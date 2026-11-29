"""Nouveautés de l'application Windows : fichiers locaux, worker WhisperX, repli NVENC."""
import json
import subprocess
import sys

import pytest

from clipper.config import DEFAULTS
from clipper.cut import cut_clip, pick_encoder, probe_duration
from clipper.ingest import local_id
from clipper.pipeline import add_local
from clipper.titles import build_description
from clipper.transcribe import WhisperXTranscriber


@pytest.fixture(scope="module")
def petite_video(tmp_path_factory):
    p = tmp_path_factory.mktemp("loc") / "Mon podcast.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "testsrc=size=320x180:rate=10:duration=8",
                    "-f", "lavfi", "-i", "sine=duration=8", "-c:v", "libx264", "-preset", "ultrafast",
                    "-c:a", "aac", str(p)], check=True)
    return p


def test_import_local_et_doublon(cfg, db, petite_video):
    new, vid = add_local(cfg, db, str(petite_video), youtube_url="https://youtu.be/dQw4w9WgXcQ")
    assert new
    v = db.get_video(vid)
    assert v["kind"] == "local" and v["youtube_id"] == local_id(petite_video)
    assert v["title"] == "Mon podcast" and v["link_youtube_id"] == "dQw4w9WgXcQ"
    assert v["duration"] == pytest.approx(8, abs=0.2)
    assert add_local(cfg, db, str(petite_video)) == (False, vid)


def test_import_local_refuse_fichier_invalide(cfg, db, tmp_path):
    bad = tmp_path / "pas_une_video.mp4"
    bad.write_text("rien")
    with pytest.raises(RuntimeError):
        add_local(cfg, db, str(bad))
    with pytest.raises(FileNotFoundError):
        add_local(cfg, db, str(tmp_path / "absent.mp4"))


def test_description_sans_lien_pour_un_fichier_local(cfg):
    v = {"title": "Cours", "youtube_id": "local-abc", "link_youtube_id": None, "channel": None}
    d = build_description("Résumé.", cfg, v, 65)
    assert "http" not in d and "01:05" in d


FAKE_WORKER = r'''
import json, sys
media, out, opts = sys.argv[1:]
o = json.load(open(opts, encoding="utf-8"))
if o["model"] == "boum":
    print("Traceback: CUDA out of memory", flush=True); sys.exit(1)
for p in (0, 50, 100):
    print(f"PROGRESS transcription {p}", flush=True)
print("INFO modèle chargé", flush=True)
seg = {"start": 0, "end": 1, "speaker": "SPEAKER_00",
       "words": [{"word": "Bonjour.", "start": 0.0, "end": 0.5, "speaker": "SPEAKER_00"}]}
json.dump({"language": "fr", "segments": [seg]}, open(out, "w", encoding="utf-8"))
'''


def test_worker_sous_processus(tmp_path):
    worker = tmp_path / "worker.py"
    worker.write_text(FAKE_WORKER, encoding="utf-8")
    seen = []
    tr = WhisperXTranscriber({**DEFAULTS["transcription"]}, python=sys.executable,
                             progress=lambda st, p: seen.append((st, p)))
    tr.worker = worker
    data = tr.transcribe(tmp_path / "x.mp4")
    assert data["words"] == [{"w": "Bonjour.", "s": 0.0, "e": 0.5, "spk": "S1"}]
    assert seen == [("transcription", 0.0), ("transcription", 50.0), ("transcription", 100.0)]

    tr = WhisperXTranscriber({**DEFAULTS["transcription"], "model": "boum"}, python=sys.executable)
    tr.worker = worker
    with pytest.raises(RuntimeError, match="CUDA out of memory"):
        tr.transcribe(tmp_path / "x.mp4")


def test_worker_annulable(tmp_path):
    worker = tmp_path / "worker.py"
    worker.write_text(FAKE_WORKER, encoding="utf-8")
    tr = WhisperXTranscriber({**DEFAULTS["transcription"]}, python=sys.executable, cancel=lambda: True)
    tr.worker = worker
    with pytest.raises(RuntimeError, match="annulée"):
        tr.transcribe(tmp_path / "x.mp4")


def test_repli_processeur_si_nvenc_indisponible(petite_video, tmp_path):
    """Sans carte NVIDIA, forcer NVENC doit échouer proprement puis basculer sur x264."""
    ccfg = {**DEFAULTS["cut"], "encoder": "nvenc", "width": 320, "height": 180, "preset": "ultrafast"}
    assert pick_encoder(ccfg) == "h264_nvenc"
    out = cut_clip(petite_video, tmp_path / "c.mp4", 1.0, 5.0, ccfg)
    assert probe_duration(out) == pytest.approx(4.0, abs=0.15)
    assert pick_encoder({**ccfg, "encoder": "x264"}) == "libx264"


def test_erreurs_reseau_expliquees():
    from clipper.ingest import explain_error
    assert "antivirus" in explain_error(RuntimeError("[SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed"))
    assert "délai dépassé" in explain_error(RuntimeError("Read timed out. (read timeout=20)"))
    assert "cookies" in explain_error(RuntimeError("ERROR: [youtube] x: Sign in to confirm you're not a bot"))
    assert explain_error(RuntimeError("autre chose")) == "autre chose"


def test_script_installation_reseau():
    from pathlib import Path
    ps = (Path(__file__).resolve().parent.parent / "packaging" / "install-deps.ps1").read_bytes()
    assert ps.startswith(b"\xef\xbb\xbf")  # BOM UTF-8 : obligatoire pour PowerShell 5.1
    text = ps.decode("utf-8-sig")
    for needle in ("UV_SYSTEM_CERTS", "UV_HTTP_TIMEOUT", "Use-SystemProxy", "Test-Network", "nouvel essai",
                   "python-runtime", "UV_PYTHON_DOWNLOADS", "New-Env"):
        assert needle in text
    # Plus jamais « uv python install » : il crée une jonction refusée par certains Windows 11 (erreur 448).
    assert '"python", "install"' not in text and "UV_NATIVE_TLS" not in text
