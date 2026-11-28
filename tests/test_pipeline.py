"""Bout en bout : vraie vidéo synthétique (ffmpeg), transcription et Claude simulés."""
import json
import shutil
import subprocess

import pytest

from clipper import ingest
from clipper.cut import probe_duration
from clipper.llm import LLMResult
from clipper.pipeline import run_all

DUREE = 360  # 6 minutes ; les tests utilisent des clips de 20 à 60 s pour aller vite


@pytest.fixture(scope="session")
def source_video(tmp_path_factory):
    """Vidéo 320×180 à 5 i/s + bip 440 Hz, assez légère pour des tests rapides."""
    p = tmp_path_factory.mktemp("src") / "source.mkv"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-i", f"testsrc=size=320x180:rate=5:duration={DUREE}",
                    "-f", "lavfi", "-i", f"sine=frequency=440:duration={DUREE}:sample_rate=16000",
                    "-c:v", "libx264", "-preset", "ultrafast", "-c:a", "aac", "-shortest", str(p)],
                   check=True)
    return p


@pytest.fixture
def fast_cfg(cfg):
    """Sorties réduites pour accélérer les tests."""
    cfg["cut"].update(width=320, height=180, preset="ultrafast", crf=30)
    cfg["thumbnail"]["n_frames"] = 3
    cfg["selection"].update(min_duration=20, max_duration=60)
    return cfg


class FakeTranscriber:
    name = "fake"

    def __init__(self):
        self.calls = 0

    def transcribe(self, path):
        self.calls += 1
        words = []
        for i in range(120):  # 120 phrases de 3 mots sur 3 s, puis 0,8 s de silence
            for j, w in enumerate(["Mot", "numéro", f"{i}."]):
                words.append({"w": w, "s": i * 3 + j * 0.8, "e": i * 3 + j * 0.8 + 0.6,
                              "spk": "S1" if i % 20 < 10 else "S2"})
        return {"language": "fr", "words": words}


def fake_call_factory(prompts):
    def call(prompt, schema, step_cfg, pricing, fallbacks=True):
        prompts.append(prompt)
        assert "{{" not in prompt
        if "candidates" in schema["properties"]:
            # 5 clips de ~38 s + 1 trop court (~9 s) qui doit être écarté par les bornes.
            cands = [{"start_index": k * 20, "end_index": k * 20 + 12, "topic": f"Sujet {k}",
                      "score": 90 - k, "reason": "autonome"} for k in range(5)]
            cands.append({"start_index": 110, "end_index": 112, "topic": "Court", "score": 40, "reason": ""})
            data = {"candidates": cands}
        else:
            ids = [int(x.split()[0]) for x in prompt.split("### Clip ")[1:]]
            data = {"clips": [{"clip_id": i, "titles": [f"Titre {i} a", f"Titre {i} b", "x" * 70],
                               "description": "Ce qu'on apprend.", "tags": [f"t{k}" for k in range(10)],
                               "thumbnail_text": "Trois mots forts"} for i in ids]}
        return LLMResult(data=data, model=step_cfg["model"], input_tokens=20000, output_tokens=1500, usd=0.11)
    return call


def fake_download_factory(source):
    def fake_download(cfg, yid, url, progress=None):
        if yid == "bad00000000":
            raise RuntimeError("vidéo indisponible")
        d = cfg.video_dir(yid)
        dst = d / "source.mkv"
        if not dst.exists():
            shutil.copy(source, dst)
        meta = {"id": yid, "title": f"Titre {yid}", "channel": "Chaîne", "duration": DUREE}
        (d / "info.json").write_text(json.dumps(meta), encoding="utf-8")
        return dst, meta
    return fake_download


def test_pipeline_complet_isole_les_echecs_et_reprend(fast_cfg, db, monkeypatch, source_video):
    cfg = fast_cfg
    monkeypatch.setattr(ingest, "download", fake_download_factory(source_video))
    db.add_video("bad00000000", "u")
    db.add_video("good0000000", "u")
    tr, prompts = FakeTranscriber(), []
    call = fake_call_factory(prompts)

    assert run_all(cfg, db, transcriber=tr, call=call) == (1, 1)
    bad, good = db.get_video_by_yt("bad00000000"), db.get_video_by_yt("good0000000")
    assert bad["stage"] == "added" and "indisponible" in bad["error"] and bad["attempts"] == 1
    assert good["stage"] == "ready" and good["error"] is None
    assert db.video_cost(good["id"]) == pytest.approx(0.22)  # sélection + titres

    clips = db.list_clips(good["id"])
    assert len(clips) == 6
    court = [c for c in clips if c["topic"] == "Court"][0]
    assert court["status"] == "rejected_bounds" and "trop court" in court["status_reason"]

    for c in db.active_clips(good["id"]):
        # Bornes : marge de 0,3 s autour des phrases (le silence entre phrases fait 0,8 s).
        assert c["start"] == pytest.approx(c["orig_start"] - 0.3) or c["start"] == 0
        assert c["end"] == pytest.approx(c["orig_end"] + 0.3)
        # Titres : 3 propositions, toutes ≤ 60 caractères ; lien source avec timecode.
        titles = json.loads(c["titles"])
        assert len(titles) == 3 and all(len(t) <= 60 for t in titles)
        assert f"&t={int(c['start'])}s" in c["description"]
        assert len(json.loads(c["tags"])) == 10
        # Découpe : durée exacte à une frame près (5 i/s ici).
        assert probe_duration(c["video_path"]) == pytest.approx(c["end"] - c["start"], abs=0.25)
        assert len(json.loads(c["frames"])) == 3

    # Deuxième passage : rien n'est refait pour la vidéo terminée.
    n_prompts = len(prompts)
    assert run_all(cfg, db, transcriber=tr, call=call) == (0, 1)
    assert tr.calls == 1 and len(prompts) == n_prompts
    assert db.get_video_by_yt("bad00000000")["attempts"] == 2


def test_reprise_apres_crash_sans_repayer(fast_cfg, db, monkeypatch, source_video):
    """Crash après l'appel à Claude mais avant l'écriture en base : le cache évite de repayer."""
    cfg = fast_cfg
    monkeypatch.setattr(ingest, "download", fake_download_factory(source_video))
    db.add_video("good0000000", "u")
    tr, prompts = FakeTranscriber(), []
    call = fake_call_factory(prompts)

    import clipper.pipeline as p
    original = p.DB.replace_candidates

    def crash(self, *a, **k):
        raise KeyboardInterrupt("coupure")
    monkeypatch.setattr(p.DB, "replace_candidates", crash)
    with pytest.raises(KeyboardInterrupt):
        run_all(cfg, db, transcriber=tr, call=call)
    monkeypatch.setattr(p.DB, "replace_candidates", original)

    assert run_all(cfg, db, transcriber=tr, call=call) == (1, 0)
    assert tr.calls == 1
    assert len(prompts) == 2  # 1 sélection (jamais repayée) + 1 titres
    assert len(db.list_clips()) == 6
