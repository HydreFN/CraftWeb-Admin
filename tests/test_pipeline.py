"""Bout en bout avec téléchargement, transcription et Claude simulés."""
import json

from clipper import ingest
from clipper.llm import LLMResult
from clipper.pipeline import run_all


class FakeTranscriber:
    name = "fake"

    def __init__(self):
        self.calls = 0

    def transcribe(self, path):
        self.calls += 1
        words = []
        for i in range(400):  # 400 phrases de 3 mots, ~3 s chacune
            for j, w in enumerate(["Mot", "numéro", f"{i}."]):
                words.append({"w": w, "s": i * 3 + j, "e": i * 3 + j + 0.8, "spk": "S1" if i % 20 < 10 else "S2"})
        return {"language": "fr", "words": words}


def fake_call_factory(counter):
    def call(prompt, schema, step_cfg, pricing, fallbacks=True):
        counter.append(prompt)
        assert "[0] 00:00" in prompt and "{{" not in prompt
        cands = [{"start_index": k * 80, "end_index": k * 80 + 60, "topic": f"Sujet {k}",
                  "score": 90 - k, "reason": "autonome"} for k in range(5)]
        return LLMResult(data={"candidates": cands}, model=step_cfg["model"],
                         input_tokens=20000, output_tokens=1500, usd=0.11)
    return call


def fake_download(cfg, yid, url):
    if yid == "bad00000000":
        raise RuntimeError("vidéo indisponible")
    d = cfg.video_dir(yid)
    (d / "source.mkv").write_bytes(b"x")
    meta = {"id": yid, "title": f"Titre {yid}", "channel": "Chaîne", "duration": 1200}
    (d / "info.json").write_text(json.dumps(meta), encoding="utf-8")
    return d / "source.mkv", meta


def test_pipeline_isole_les_echecs_et_reprend(cfg, db, monkeypatch):
    monkeypatch.setattr(ingest, "download", fake_download)
    db.add_video("bad00000000", "u")
    db.add_video("good0000000", "u")
    tr, prompts = FakeTranscriber(), []
    call = fake_call_factory(prompts)

    assert run_all(cfg, db, transcriber=tr, call=call) == (1, 1)
    bad, good = db.get_video_by_yt("bad00000000"), db.get_video_by_yt("good0000000")
    assert bad["stage"] == "added" and "indisponible" in bad["error"] and bad["attempts"] == 1
    assert good["stage"] == "selected" and good["error"] is None
    assert len(db.list_clips(good["id"])) == 5
    assert db.video_cost(good["id"]) == 0.11

    # Deuxième passage : rien n'est refait pour la vidéo terminée.
    assert run_all(cfg, db, transcriber=tr, call=call) == (0, 1)
    assert tr.calls == 1 and len(prompts) == 1
    assert db.get_video_by_yt("bad00000000")["attempts"] == 2


def test_reprise_apres_crash_sans_repayer(cfg, db, monkeypatch):
    """Crash après l'appel à Claude mais avant l'écriture en base : le cache évite de repayer."""
    monkeypatch.setattr(ingest, "download", fake_download)
    db.add_video("good0000000", "u")
    tr, prompts = FakeTranscriber(), []
    call = fake_call_factory(prompts)

    import clipper.pipeline as p
    original = p.DB.replace_candidates

    def crash(self, *a, **k):
        raise KeyboardInterrupt("coupure")
    monkeypatch.setattr(p.DB, "replace_candidates", crash)
    try:
        run_all(cfg, db, transcriber=tr, call=call)
    except KeyboardInterrupt:
        pass
    monkeypatch.setattr(p.DB, "replace_candidates", original)

    assert run_all(cfg, db, transcriber=tr, call=call) == (1, 0)
    assert tr.calls == 1 and len(prompts) == 1  # ni retranscription ni second appel payant
    assert len(db.list_clips()) == 5
