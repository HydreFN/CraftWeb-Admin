"""Interface : réglages, clés API, import par l'API, file de traitement, annulation."""
import time

import pytest
from fastapi.testclient import TestClient

import clipper.pipeline as pipeline
from clipper import system
from clipper.config import load_config
from clipper.webapp import create_app


@pytest.fixture
def client(cfg):
    return TestClient(create_app(cfg))


def test_pages(client):
    for path in ("/", "/settings", "/components", "/static/app.css", "/static/icon.png"):
        assert client.get(path).status_code == 200, path


def test_reglages_enregistres_et_valides(cfg, client):
    s = client.get("/api/settings").json()
    keys = [f["key"] for sec in s["sections"] for f in sec["fields"]]
    assert "transcription.model" in keys and "cut.encoder" in keys
    r = client.post("/api/settings", json={"values": {"transcription.batch_size": 8, "transcription.language": "",
                                                      "cut.encoder": "nvenc", "thumbnail.color": "#FF0000"}})
    assert r.status_code == 200
    fresh = load_config(cfg.source)
    assert fresh["transcription"]["batch_size"] == 8 and fresh["transcription"]["language"] is None
    assert fresh["cut"]["encoder"] == "nvenc" and fresh["thumbnail"]["color"] == "#FF0000"
    assert (cfg.root / "config.local.yaml").exists()
    # Refus : valeur hors liste, couleur invalide, incohérence min/max, réglage inconnu.
    for bad in ({"cut.encoder": "rien"}, {"thumbnail.color": "rouge"}, {"selection.min_duration": 400},
                {"paths.db": "x"}, {"transcription.batch_size": -1}):
        assert client.post("/api/settings", json={"values": bad}).status_code == 400, bad


def test_cles_api_masquees(cfg, client, monkeypatch):
    monkeypatch.delenv("ANTHROPIC_API_KEY", raising=False)
    assert client.post("/api/keys", json={"ANTHROPIC_API_KEY": "sk-ant-api03-abcdefghijklmnop1234"}).status_code == 200
    env = system.read_env(cfg.root / ".env")
    assert env["ANTHROPIC_API_KEY"] == "sk-ant-api03-abcdefghijklmnop1234"
    keys = {k["key"]: k for k in client.get("/api/settings").json()["keys"]}
    assert keys["ANTHROPIC_API_KEY"]["set"] and "abcdefghij" not in keys["ANTHROPIC_API_KEY"]["masked"]
    assert client.get("/api/state").json()["keys"]["ANTHROPIC_API_KEY"] is True
    assert client.post("/api/keys/test", json={"key": "HF_TOKEN"}).json()["ok"] is False  # aucune clé
    monkeypatch.delenv("ANTHROPIC_API_KEY", raising=False)


def test_ajout_url_invalide(client):
    assert client.post("/api/videos/url", json={"url": "pas une url"}).status_code == 400


def test_import_local_et_file_de_traitement(cfg, client, monkeypatch, tmp_path):
    import subprocess
    f = tmp_path / "cours.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "testsrc=size=160x90:rate=5:duration=3",
                    "-f", "lavfi", "-i", "sine=duration=3", "-c:v", "libx264", "-preset", "ultrafast", str(f)], check=True)
    r = client.post("/api/videos/local", json={"path": str(f), "title": "Cours 1"})
    assert r.status_code == 200 and r.json()["new"]
    vid = r.json()["id"]
    assert client.post("/api/videos/local", json={"path": str(tmp_path / "absent.mp4")}).status_code == 400

    started, release = [], []

    def fake_process(cfg_, db, video_id, progress=None, cancel=None, **_):
        started.append(video_id)
        progress(video_id, "Transcription", 42.0)
        while not cancel():
            time.sleep(0.02)
        raise pipeline.Cancelled()

    monkeypatch.setattr(pipeline, "process_video", fake_process)
    assert client.post(f"/api/videos/{vid}/process").json()["queued"] is True
    for _ in range(100):
        cur = client.get("/api/state").json()["jobs"]["current"]
        if cur and cur["pct"] == 42.0:
            break
        time.sleep(0.05)
    assert cur["label"] == "Transcription" and cur["video_id"] == vid
    assert client.post(f"/api/videos/{vid}/process").json()["queued"] is False  # déjà en cours
    assert client.post(f"/api/videos/{vid}/delete").status_code == 400          # pas pendant le traitement
    client.post("/api/cancel")
    for _ in range(100):
        if client.get("/api/state").json()["jobs"]["current"] is None:
            break
        time.sleep(0.05)
    assert client.get("/api/state").json()["jobs"]["current"] is None
    assert client.post(f"/api/videos/{vid}/delete").status_code == 200
    assert client.get("/api/state").json()["videos"] == []
    logs = client.get("/api/logs").json()["logs"]
    assert any("Arrêt demandé" in r["msg"] for r in logs)


def test_premier_lancement_cree_la_configuration(tmp_path, monkeypatch):
    monkeypatch.setenv("CLIPPER_CONFIG_DIR", str(tmp_path / "conf"))
    cfg_path = system.ensure_user_config()
    cfg = load_config(cfg_path)
    assert (tmp_path / "conf" / "prompts" / "selection.md").exists()
    assert cfg.path("db") == tmp_path / "conf" / "clipper.db"
    assert cfg.path("prompts_dir") == tmp_path / "conf" / "prompts"
    # Un prompt modifié par l'utilisateur n'est jamais écrasé.
    (tmp_path / "conf" / "prompts" / "selection.md").write_text("perso", encoding="utf-8")
    system.ensure_user_config()
    assert (tmp_path / "conf" / "prompts" / "selection.md").read_text(encoding="utf-8") == "perso"
