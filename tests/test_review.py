"""Page de revue : statuts, édition, ajustement, changement d'image, fichiers servis."""
import json

import pytest
from fastapi.testclient import TestClient

from clipper import ingest
from clipper.config import load_config
from clipper.db import DB
from clipper.pipeline import run_all
from clipper.review import create_app
from conftest import ROOT
from test_pipeline import FakeTranscriber, fake_call_factory, fake_download_factory, source_video  # noqa: F401


@pytest.fixture(scope="module")
def ready(tmp_path_factory, source_video):
    """Pipeline exécuté une fois pour tout le module (chaque test touche des clips différents)."""
    tmp = tmp_path_factory.mktemp("review")
    (tmp / "config.yaml").write_text(
        f"paths:\n  data_dir: {tmp}/data\n  db: {tmp}/data/c.db\n  log: {tmp}/data/c.log\n"
        f"  prompts_dir: {ROOT}/prompts\n"
        "selection: {min_duration: 20, max_duration: 60}\n"
        "cut: {width: 320, height: 180, preset: ultrafast, crf: 30}\nthumbnail: {n_frames: 3}\n",
        encoding="utf-8")
    cfg = load_config(tmp / "config.yaml")
    db = DB(cfg.path("db"))
    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(ingest, "download", fake_download_factory(source_video))
        db.add_video("good0000000", "u")
        run_all(cfg, db, transcriber=FakeTranscriber(), call=fake_call_factory([]))
    return cfg, db, TestClient(create_app(cfg))


def test_pages_et_fichiers(ready):
    cfg, db, client = ready
    vid = db.get_video_by_yt("good0000000")["id"]
    assert client.get("/").status_code == 200
    state = client.get("/api/state").json()
    assert state["videos"][0]["title"] == "Titre good0000000" and state["videos"][0]["done"]
    page = client.get(f"/video/{vid}")
    assert page.status_code == 200 and "window.CLIPS" in page.text and "écarté" in page.text
    assert client.get("/next", follow_redirects=False).headers["location"] == f"/video/{vid}"
    clip = db.active_clips(vid)[0]
    r = client.get(f"/media/{clip['id']}/video", headers={"Range": "bytes=0-99"})
    assert r.status_code == 206 and len(r.content) == 100  # lecture partielle pour le lecteur
    assert client.get(f"/media/{clip['id']}/thumb").headers["content-type"] == "image/jpeg"
    assert client.get(f"/media/{clip['id']}/frame/0").status_code == 200
    assert client.get(f"/media/{clip['id']}/frame/99").status_code == 404


def test_valider_rejeter_et_editer(ready):
    cfg, db, client = ready
    vid = db.get_video_by_yt("good0000000")["id"]
    a, b = db.active_clips(vid)[:2]
    assert client.post(f"/api/clip/{a['id']}/status", json={"status": "approved"}).json()["status"] == "approved"
    assert client.post(f"/api/clip/{b['id']}/status", json={"status": "rejected"}).json()["status"] == "rejected"
    assert client.post(f"/api/clip/{b['id']}/status", json={"status": "publié"}).status_code == 400
    r = client.post(f"/api/clip/{a['id']}/meta", json={
        "titles": ["Nouveau titre", "B", "C"], "chosen_title": "Nouveau titre",
        "description": "Desc", "tags": ["a", " b ", ""], "thumb_text": "Trois mots ici"})
    assert r.status_code == 200
    row = db.get_clip(a["id"])
    assert row["chosen_title"] == "Nouveau titre" and json.loads(row["tags"]) == ["a", "b"]
    assert client.post(f"/api/clip/{a['id']}/meta", json={"chosen_title": "x" * 101}).status_code == 400
    rb = [c for c in db.list_clips(vid) if c["status"] == "rejected_bounds"][0]
    assert client.post(f"/api/clip/{rb['id']}/status", json={"status": "approved"}).status_code == 400
    # Les statuts survivent à un redémarrage (tout est en SQLite).
    assert db.count_clips(vid) == {"approved": 1, "rejected": 1, "candidate": 3, "rejected_bounds": 1}


def test_ajuster_redecoupe_et_suit_le_lien_source(ready):
    cfg, db, client = ready
    vid = db.get_video_by_yt("good0000000")["id"]
    clip = db.active_clips(vid)[3]
    old_video = clip["video_path"]
    r = client.post(f"/api/clip/{clip['id']}/adjust", json={"d_start": -1, "d_end": 2})
    assert r.status_code == 200
    new = db.get_clip(clip["id"])
    assert new["start"] == pytest.approx(clip["start"] - 1) and new["end"] == pytest.approx(clip["end"] + 2)
    assert new["video_path"] != old_video and f"&t={int(new['start'])}s" in new["description"]
    from pathlib import Path
    assert Path(new["video_path"]).exists() and not Path(old_video).exists()
    # Hors limites (60 s max en test) : refusé avec un motif, bornes inchangées.
    r = client.post(f"/api/clip/{clip['id']}/adjust", json={"d_start": 0, "d_end": 60})
    assert r.status_code == 400 and "trop long" in r.json()["detail"]
    assert db.get_clip(clip["id"])["end"] == new["end"]


def test_changer_image_en_un_clic(ready):
    cfg, db, client = ready
    clip = db.active_clips(db.get_video_by_yt("good0000000")["id"])[-1]
    other = (clip["frame_index"] + 1) % 3
    r = client.post(f"/api/clip/{clip['id']}/thumbnail", json={"index": other})
    assert r.status_code == 200 and r.json()["frame_index"] == other
