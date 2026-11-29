"""Trend Radar — intégration : scan complet, sources en échec, quotas, Auto Radar, API web, Shorts 9:16."""
import json
import subprocess
import time

import httpx
import pytest
from fastapi.testclient import TestClient

from clipper.config import load_config
from clipper.db import DB
from clipper.llm import LLMResult
from clipper.radar import queries as q
from clipper.radar.actions import RightsRequired, generate_shorts, import_item
from clipper.radar.engine import Radar
from clipper.radar.runner import RadarRunner
from clipper.webapp import create_app
from conftest import ROOT
from radar_fakes import KEYS, Fake


@pytest.fixture
def rcfg(tmp_path):
    (tmp_path / "config.yaml").write_text(
        f"paths:\n  data_dir: {tmp_path}/data\n  db: {tmp_path}/data/c.db\n  log: {tmp_path}/data/c.log\n"
        f"  prompts_dir: {ROOT}/prompts\n"
        "radar:\n  backoff: 0\n  profile:\n    niches: [fortnite]\n    channels: {youtube: [UCbbbbbbbbbbbbbbbbbbbbbb]}\n"
        "  shorts: {min_duration: 3, max_duration: 30, max_moments: 2}\n"
        "cut: {width: 320, height: 180, preset: ultrafast, crf: 30}\n", encoding="utf-8")
    return load_config(tmp_path / "config.yaml")


def radar(cfg, fake=None, keys=KEYS):
    db = DB(cfg.path("db"))
    return Radar(cfg, db.conn, transport=httpx.MockTransport(fake or Fake()), keys=keys), db


ALL = {"categories": ["fortnite", "podcasts"], "platforms": ["youtube", "shorts", "twitch", "kick", "google_trends"]}


def test_scan_complet(rcfg):
    r, db = radar(rcfg)
    res = r.scan(ALL)
    assert res["items"] >= 6 and all(s["ok"] for s in res["sources"].values())
    items = q.list_items(db.conn, {}, 50)
    assert items == sorted(items, key=lambda i: -i["score"])
    podcast = next(i for i in items if i["title"].startswith("Podcast"))
    assert podcast["rights"] == "own"  # chaîne déclarée dans le profil
    short = next(i for i in items if i["kind"] == "short")
    assert short["channel_size"] is None  # abonnés masqués : jamais inventés
    assert q.list_items(db.conn, {"platforms": ["shorts"]})[0]["kind"] == "short"
    assert all(i["platform"] == "twitch" for i in q.list_items(db.conn, {"platforms": ["twitch"]}))
    assert all(i["score"] >= 80 for i in q.list_items(db.conn, {"min_score": 80}))
    assert {t for t in q.latest_trends(db.conn)} >= {"google_trends", "twitch", "kick"}


def test_une_source_en_panne_n_arrete_pas_les_autres(rcfg):
    fake = Fake(fail={"api.twitch.tv/helix/games/top": 500})
    r, db = radar(rcfg, fake)
    r.http.retries = 1
    res = r.scan(ALL)
    assert res["sources"]["twitch"]["ok"] is False and "erreur serveur" in res["sources"]["twitch"]["message"]
    assert res["sources"]["youtube"]["ok"] and res["sources"]["google_trends"]["ok"]
    assert res["items"] > 0


def test_sans_cle_rien_n_est_invente(rcfg):
    fake = Fake(fail={"trends.google.com/trending/rss": 503})
    r, db = radar(rcfg, fake, keys={})
    r.http.retries = 0
    res = r.scan({"platforms": ["youtube", "twitch", "kick", "google_trends", "tiktok", "instagram"]})
    assert res["items"] == 0 and res["trends"] == 0
    assert res["sources"]["youtube"]["missing"] and res["sources"]["twitch"]["missing"]
    assert res["sources"]["tiktok"]["unavailable"] and res["sources"]["instagram"]["unavailable"]
    assert q.list_items(db.conn, {}) == []
    assert sum(1 for k in ("youtube", "twitch", "kick") if r.source_status()[k]["ready"]) == 0


def test_quota_youtube_respecte(rcfg):
    rcfg["radar"]["youtube_daily_budget"] = 250
    fake = Fake()
    r, db = radar(rcfg, fake)
    res = r.scan({"categories": ["fortnite", "podcasts", "business"], "platforms": ["youtube"]})
    assert r.yt_quota.used() <= 250
    assert res["sources"]["youtube"].get("quota")
    assert fake.calls.get("www.googleapis.com/youtube/v3/search", 0) == 0


def test_cache_entre_deux_scans(rcfg):
    fake = Fake()
    r, db = radar(rcfg, fake)
    r.scan(ALL)
    used = r.yt_quota.used()
    n = sum(fake.calls.values())
    time.sleep(1.1)  # régression : la date de recherche ne doit pas casser le cache d'une seconde à l'autre
    r.scan(ALL)
    assert r.yt_quota.used() == used  # tout vient du cache
    assert sum(fake.calls.values()) == n


def test_sujets_emergents_au_deuxieme_scan(rcfg):
    r, db = radar(rcfg)
    r.scan({"platforms": ["google_trends"]})
    assert q.emerging_topics(db.conn) == []  # pas d'historique : rien n'est présenté comme « nouveau »
    db.conn.execute("UPDATE radar_trends SET ts = ts - 3600")
    db.conn.execute("DELETE FROM radar_cache")
    db.conn.execute("INSERT INTO radar_trends (scan_id, source, term, weight, ts) VALUES (999, 'kick', 'Nouveau Jeu', 0.9, ?)",
                    (time.time(),))
    db.conn.commit()
    em = q.emerging_topics(db.conn)
    assert em and em[0]["term"] == "Nouveau Jeu" and em[0]["status"] == "nouveau"


def test_auto_radar_et_alertes(rcfg):
    runner = RadarRunner(lambda: rcfg, transport=httpx.MockTransport(Fake()), keys=KEYS, start_scheduler=False)
    assert not runner.auto_due()
    rcfg["radar"]["auto"].update(enabled=True, interval_minutes=15, notify_score=60, notify_min_confidence=0)
    assert runner.auto_due()
    runner.last_auto = time.time()
    assert not runner.auto_due() and runner.auto_due(time.time() + 15 * 60 + 1)
    assert runner.submit_scan(ALL, auto=True)
    for _ in range(100):
        if runner.status()["last_result"] and not runner.status()["current"]:
            break
        time.sleep(0.05)
    alerts = runner.status()["alerts"]
    assert alerts and all(a["score"] >= 60 for a in alerts)
    db = DB(rcfg.path("db"))
    assert db.conn.execute("SELECT COUNT(*) FROM radar_items WHERE notified = 1").fetchone()[0] >= len(alerts)
    assert runner.check_alerts(Radar(rcfg, db.conn, keys=KEYS)) == []  # jamais deux fois la même alerte
    assert db.conn.execute("SELECT auto FROM radar_scans").fetchone()[0] == 1


def test_import_et_droits(rcfg):
    r, db = radar(rcfg)
    r.scan(ALL)
    items = {i["title"]: i for i in q.list_items(db.conn, {}, 50)}
    live = next(i for i in items.values() if i["kind"] == "live")
    with pytest.raises(ValueError, match="Direct"):
        import_item(rcfg, db, live["id"])
    fortnite = items["Fortnite : la nouvelle saison est folle"]
    with pytest.raises(RightsRequired):
        import_item(rcfg, db, fortnite["id"])
    vid = import_item(rcfg, db, fortnite["id"], confirm=True)
    row = db.conn.execute("SELECT rights, rights_confirmed_at FROM radar_items WHERE id = ?", (fortnite["id"],)).fetchone()
    assert row["rights"] == "confirmed" and row["rights_confirmed_at"]
    assert db.get_video(vid)["radar_item_id"] == fortnite["id"]
    vod = next(i for i in items.values() if i["kind"] == "vod")
    vid2 = import_item(rcfg, db, vod["id"], confirm=True)
    assert db.get_video(vid2)["kind"] == "remote" and db.get_video(vid2)["youtube_id"].startswith("twitch-")
    assert db.conn.execute("SELECT COUNT(*) FROM radar_feedback").fetchone()[0] > 0  # apprentissage


def test_attribution_creative_commons(rcfg):
    from clipper.titles import build_description
    r, db = radar(rcfg)
    rcfg["radar"]["profile"]["channels"] = {}
    r.scan(ALL)
    cc = next(i for i in q.list_items(db.conn, {}, 50) if i["rights"] == "cc")
    vid = import_item(rcfg, db, cc["id"])  # licence CC : pas de confirmation nécessaire
    d = build_description("Résumé.", rcfg, db.get_video(vid), 10)
    assert "Creative Commons" in d and cc["url"] in d


# ── API web ─────────────────────────────────────────────────

def fake_meta_call(prompt, schema, step, pricing, fallbacks=True):
    assert "{{" not in prompt and "inventer de timestamp" in prompt
    return LLMResult(data={"clip_potential": 70, "explanation": "e", "what_to_look_for": ["a"], "recommended_platform": "tiktok",
                           "ideal_clip_duration_s": 999, "hook": "h", "title": "t" * 80, "description": "d",
                           "hashtags": ["fortnite"], "risks": "r"}, model="claude-opus-5-5", usd=0.002)


def wait(client, path="/api/radar/status"):
    for _ in range(200):
        s = client.get(path).json()
        if not s["current"] and not s["pending"]:
            return s
        time.sleep(0.05)
    raise AssertionError("délai dépassé")


def test_api_web_complete(rcfg):
    app = create_app(rcfg, radar_transport=httpx.MockTransport(Fake()), radar_keys=KEYS, radar_call=fake_meta_call,
                     auto_radar=False)
    c = TestClient(app)
    assert c.get("/radar").status_code == 200
    meta = c.get("/api/radar/meta").json()
    assert {x["id"] for x in meta["categories"]} >= {"gaming", "fortnite", "gta6", "roblox", "minecraft", "auto",
                                                      "streaming", "humour", "podcasts", "business", "ia", "actu", "all"}
    assert meta["sources"]["tiktok"]["unavailable"] and meta["sources"]["google_trends"]["ready"]
    assert c.post("/api/radar/scan", json={"params": ALL}).json()["queued"]
    wait(c)
    items = c.post("/api/radar/items", json={"filters": {}}).json()["items"]
    assert 0 < len(items) <= 20
    first = items[0]
    # Analyse IA : bornée, sans timestamps inventés
    assert c.post(f"/api/radar/items/{first['id']}/analyze").json()["queued"]
    wait(c)
    det = c.get(f"/api/radar/items/{first['id']}").json()
    a = det["item"]["analysis"]
    assert a["ideal_clip_duration_s"] == 180 and len(a["title"]) <= 60 and a["hashtags"] == ["#fortnite"]
    assert det["item"]["parts"]["clipping"]["quality"] == 0.3 and det["history"]
    # Favoris
    assert c.post(f"/api/radar/items/{first['id']}/favorite").json()["favorite"] is True
    assert c.post("/api/radar/items", json={"filters": {"favorites": True}}).json()["items"][0]["id"] == first["id"]
    assert c.post(f"/api/radar/items/{first['id']}/favorite").json()["favorite"] is False
    # Profil, catégories, Auto Radar, performances
    assert c.post("/api/radar/profile", json={"niches": ["minecraft"], "games": ["Minecraft"], "channels": {},
                                              "audience": {"language": "fr", "country": "fr"}}).status_code == 200
    assert load_config(rcfg.source)["radar"]["profile"]["audience"]["country"] == "FR"
    assert c.post("/api/radar/categories", json={"name": "Échecs", "keywords": ["échecs"], "games": ["Chess"]}).status_code == 200
    assert any(x["id"] == "custom-echecs" for x in c.get("/api/radar/meta").json()["categories"])
    assert c.post("/api/radar/categories", json={"name": "Échecs", "remove": True}).status_code == 200
    assert c.post("/api/radar/auto", json={"enabled": True, "interval_minutes": 7, "notify_score": 80}).status_code == 400
    assert c.post("/api/radar/auto", json={"enabled": True, "interval_minutes": 30, "notify_score": 80,
                                           "params": ALL}).status_code == 200
    assert load_config(rcfg.source)["radar"]["auto"]["interval_minutes"] == 30
    assert c.post("/api/radar/performance", json={"text": "titre;vues\nFortnite top 1;50000\nRecette;100"}).json()["rows"] == 2
    assert c.post("/api/radar/performance", json={"text": "rien"}).status_code == 400
    ins = c.get("/api/radar/insights").json()
    assert ins["history"] and ins["niches"] and ins["recommendations"]
    # Import : 409 tant que les droits ne sont pas confirmés
    target = next(i for i in items if i["rights"] == "unknown" and i["kind"] != "live")
    r = c.post(f"/api/radar/items/{target['id']}/import", json={})
    assert r.status_code == 409 and "droits" in r.json()["detail"]
    assert c.post(f"/api/radar/items/{target['id']}/import", json={"confirm": True}).json()["video_id"]


# ── Shorts 9:16 de bout en bout ─────────────────────────────

class FakeTranscriber:
    name = "fake"

    def transcribe(self, path):
        words = []
        for i in range(30):  # 30 phrases de 3 mots, 1 s chacune
            for j, w in enumerate(["Mot", "numéro", f"{i}."]):
                words.append({"w": w, "s": i * 1.0 + j * 0.3, "e": i * 1.0 + j * 0.3 + 0.25, "spk": "S1"})
        return {"language": "fr", "words": words}


def fake_moments(prompt, schema, step, pricing, fallbacks=True):
    assert "[0] 00:00" in prompt
    return LLMResult(data={"moments": [
        {"start_index": 2, "end_index": 9, "type": "punchline", "score": 88, "hook": "Écoute ça", "title": "Le moment fort",
         "description": "d", "hashtags": ["#a", "#b"], "retention": 70, "explanation": "e", "platform": "tiktok"},
        {"start_index": 15, "end_index": 22, "type": "révélation", "score": 75, "hook": "h", "title": "La révélation",
         "description": "d", "hashtags": ["#c"], "retention": 55, "explanation": "e", "platform": "youtube_shorts"},
    ]}, model="claude-opus-5-5", usd=0.05)


def test_generation_des_shorts(rcfg, tmp_path):
    src = tmp_path / "source.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "testsrc=size=640x360:rate=10:duration=30",
                    "-f", "lavfi", "-i", "sine=duration=30", "-c:v", "libx264", "-preset", "ultrafast", "-c:a", "aac",
                    str(src)], check=True)
    from clipper.pipeline import add_local
    db = DB(rcfg.path("db"))
    _, vid = add_local(rcfg, db, str(src))
    moments = generate_shorts(rcfg, db, vid, call=fake_moments, transcriber=FakeTranscriber())
    assert len(moments) == 2
    from clipper.vertical import probe_size
    rows = db.conn.execute("SELECT export_path FROM radar_moments WHERE video_id = ? ORDER BY score DESC", (vid,)).fetchall()
    from pathlib import Path
    for r in rows:
        p = Path(r["export_path"])
        assert p.exists() and probe_size(p) == (1080, 1920)
        assert p.with_suffix(".srt").read_text(encoding="utf-8").startswith("1\n")
        assert "Accroche" in p.with_suffix(".txt").read_text(encoding="utf-8")
    assert db.video_cost(vid) == pytest.approx(0.05)
    # Relancer ne repaie pas et ne réexporte pas
    again = generate_shorts(rcfg, db, vid, call=lambda *a, **k: (_ for _ in ()).throw(AssertionError("repayé")),
                            transcriber=FakeTranscriber())
    assert len(again) == 2
