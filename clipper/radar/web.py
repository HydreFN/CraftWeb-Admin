"""Routes web du Trend Radar (onglet de l'application)."""
from __future__ import annotations

import json

from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from pydantic import BaseModel

from ..config import save_local
from ..db import DB
from . import queries as q
from .actions import RightsRequired, exports_dir, generate_shorts, import_item
from .analysis import analyze_metadata
from .categories import all_categories
from .engine import PLATFORMS, Radar, import_performance_csv, record_feedback, row_to_item
from .runner import INTERVALS
from .store import loads


class ScanIn(BaseModel):
    params: dict = {}


class FiltersIn(BaseModel):
    filters: dict = {}
    limit: int = 20


class ImportIn(BaseModel):
    confirm: bool = False
    mode: str = "shorts"  # shorts | horizontal | both


class ProfileIn(BaseModel):
    channels: dict = {}
    niches: list[str] = []
    games: list[str] = []
    audience: dict = {}


class CategoryIn(BaseModel):
    name: str
    keywords: list[str] = []
    games: list[str] = []
    remove: bool = False


class AutoIn(BaseModel):
    enabled: bool
    interval_minutes: int
    notify_score: float
    notify_min_confidence: float = 50
    params: dict = {}


class CsvIn(BaseModel):
    text: str


def _clean_list(values) -> list[str]:
    return [str(v).strip() for v in values or [] if str(v).strip()][:50]


def register(app: FastAPI, state, render) -> None:
    def db() -> DB:
        return DB(state.cfg.path("db"))

    def radar(d: DB) -> Radar:
        return state.radar.radar(d)

    def get_item(d: DB, item_id: int):
        r = d.conn.execute("SELECT * FROM radar_items WHERE id = ?", (item_id,)).fetchone()
        if not r:
            raise HTTPException(404, "vidéo introuvable")
        return r

    @app.get("/radar", response_class=HTMLResponse)
    def radar_page():
        return render("radar.html", active="radar")

    @app.get("/api/radar/meta")
    def meta():
        cfg = state.cfg
        r = cfg["radar"]
        d = db()
        return {"categories": [{"id": c["id"], "name": c["name"], "custom": c["custom"], "gaming": c["gaming"],
                                "keywords": c["keywords"], "games": c["games"]} for c in all_categories(cfg)],
                "platforms": PLATFORMS, "sources": radar(d).source_status(), "profile": r["profile"],
                "auto": r["auto"], "intervals": [{"value": k, "label": v} for k, v in INTERVALS.items()],
                "rights": q.RIGHTS_LABELS}

    @app.post("/api/radar/items")
    def items(body: FiltersIn):
        return {"items": q.list_items(db().conn, body.filters, max(1, min(100, body.limit)))}

    @app.get("/api/radar/insights")
    def insights():
        d = db()
        conn = d.conn
        return {
            "trends": q.latest_trends(conn), "emerging": q.emerging_topics(conn), "low_competition": q.low_competition(conn),
            "niches": q.niche_ranking(conn, state.cfg), "formats": q.formats(conn), "creators": q.growing_creators(conn),
            "hashtags": q.hashtag_ranking(conn), "history": q.scans(conn), "recommendations": q.recommendations(conn),
            "trend_chart": q.trend_history(conn), "status": state.radar.status(),
            "sources": radar(d).source_status(),
        }

    @app.get("/api/radar/status")
    def status():
        return state.radar.status()

    @app.post("/api/radar/scan")
    def scan(body: ScanIn):
        return {"queued": state.radar.submit_scan(body.params)}

    @app.post("/api/radar/cancel")
    def cancel():
        state.radar.cancel()
        return {"ok": True}

    @app.get("/api/radar/items/{item_id}")
    def item_detail(item_id: int):
        d = db()
        r = get_item(d, item_id)
        fav, mom = q.favorites_set(d.conn), q.moments_count(d.conn)
        moments = [dict(m) | {"hashtags": loads(m["hashtags"], [])} for m in d.conn.execute(
            "SELECT * FROM radar_moments WHERE item_id = ? OR (video_id = ? AND ? IS NOT NULL) ORDER BY score DESC",
            (item_id, r["video_id"], r["video_id"]))]
        return {"item": q.item_json(r, fav, mom.get(item_id)), "history": q.item_history(d.conn, item_id),
                "moments": moments}

    @app.post("/api/radar/items/{item_id}/favorite")
    def favorite(item_id: int):
        d = db()
        r = get_item(d, item_id)
        if item_id in q.favorites_set(d.conn):
            d.conn.execute("DELETE FROM radar_favorites WHERE item_id = ?", (item_id,))
            record_feedback(d.conn, row_to_item(r), -0.5)
            fav = False
        else:
            d.conn.execute("INSERT INTO radar_favorites (item_id, added_at) VALUES (?, strftime('%s','now'))", (item_id,))
            record_feedback(d.conn, row_to_item(r), 1.0)
            fav = True
        d.conn.commit()
        return {"favorite": fav}

    @app.post("/api/radar/items/{item_id}/dismiss")
    def dismiss(item_id: int):
        d = db()
        r = get_item(d, item_id)
        d.conn.execute("UPDATE radar_items SET dismissed = 1 WHERE id = ?", (item_id,))
        d.conn.commit()
        record_feedback(d.conn, row_to_item(r), -0.5)
        return {"ok": True}

    @app.post("/api/radar/items/{item_id}/analyze")
    def analyze(item_id: int):
        get_item(db(), item_id)

        def run(rd: Radar, progress, cancel):
            progress("Analyse IA des métadonnées", None)

            def on_cost(res):
                rd.conn.execute("INSERT INTO costs (video_id, step, model, input_tokens, output_tokens, usd, created_at)"
                                " VALUES (NULL, 'radar', ?, ?, ?, ?, datetime('now'))",
                                (res.model, res.input_tokens, res.output_tokens, res.usd))
                rd.conn.commit()
            kwargs = {"call": state.radar_call} if getattr(state, "radar_call", None) else {}
            analyze_metadata(rd.cfg, rd.conn, item_id, rd.trend_index(), on_cost=on_cost, **kwargs)
            rd.rescore()
        return {"queued": state.radar.submit(f"analyze-{item_id}", "Analyse IA", run)}

    @app.post("/api/radar/items/{item_id}/import")
    def do_import(item_id: int, body: ImportIn):
        d = db()
        try:
            vid = import_item(state.cfg, d, item_id, body.confirm)
        except RightsRequired as exc:
            raise HTTPException(409, str(exc)) from None
        except ValueError as exc:
            raise HTTPException(400, str(exc)) from None
        return {"video_id": vid}

    @app.post("/api/radar/items/{item_id}/generate")
    def generate(item_id: int, body: ImportIn):
        d = db()
        try:
            vid = import_item(state.cfg, d, item_id, body.confirm)
        except RightsRequired as exc:
            raise HTTPException(409, str(exc)) from None
        except ValueError as exc:
            raise HTTPException(400, str(exc)) from None
        queued = []
        if body.mode in ("shorts", "both"):
            def run(progress, cancel, vid=vid):
                dd = DB(state.cfg.path("db"))
                kwargs = {"call": state.radar_call} if getattr(state, "radar_call", None) else {}
                generate_shorts(state.cfg, dd, vid, progress=progress, cancel=cancel, **kwargs)
            if state.jobs.submit_fn(f"shorts-{vid}", "Shorts 9:16 (Trend Radar)", run, video_id=vid):
                queued.append("shorts")
        if body.mode in ("horizontal", "both") and state.jobs.submit_video(vid):
            queued.append("horizontal")
        return {"video_id": vid, "queued": queued}

    @app.get("/api/radar/videos/{video_id}/moments")
    def moments(video_id: int):
        d = db()
        rows = d.conn.execute("SELECT * FROM radar_moments WHERE video_id = ? ORDER BY score DESC", (video_id,))
        return {"moments": [dict(m) | {"hashtags": loads(m["hashtags"], [])} for m in rows]}

    @app.post("/api/radar/videos/{video_id}/open-exports")
    def open_exports(video_id: int):
        from ..system import open_in_explorer

        v = db().get_video(video_id)
        if not v:
            raise HTTPException(404, "vidéo introuvable")
        open_in_explorer(exports_dir(state.cfg, v))
        return {"ok": True}

    # ── Profil, catégories, Auto Radar, performances ───────

    @app.post("/api/radar/profile")
    def save_profile(body: ProfileIn):
        channels = {p: _clean_list(body.channels.get(p)) for p in ("youtube", "twitch", "kick")}
        aud = {"language": (body.audience.get("language") or "fr").lower()[:5],
               "country": (body.audience.get("country") or "FR").upper()[:2]}
        save_local(state.cfg.source, {"radar": {"profile": {"channels": channels, "niches": _clean_list(body.niches),
                                                             "games": _clean_list(body.games), "audience": aud}}})
        state.reload()
        d = db()
        radar(d).rescore()
        return {"ok": True}

    @app.post("/api/radar/categories")
    def save_category(body: CategoryIn):
        current = list(state.cfg["radar"].get("custom_categories") or [])
        current = [c for c in current if c.get("name", "").lower() != body.name.strip().lower()]
        if not body.remove:
            if len(body.name.strip()) < 2:
                raise HTTPException(400, "nom de catégorie trop court")
            current.append({"name": body.name.strip(), "keywords": _clean_list(body.keywords) or [body.name.strip()],
                            "games": _clean_list(body.games)})
        save_local(state.cfg.source, {"radar": {"custom_categories": current}})
        state.reload()
        return {"ok": True}

    @app.post("/api/radar/auto")
    def save_auto(body: AutoIn):
        if body.interval_minutes not in INTERVALS:
            raise HTTPException(400, "fréquence invalide")
        if not 0 <= body.notify_score <= 100:
            raise HTTPException(400, "seuil invalide")
        save_local(state.cfg.source, {"radar": {"auto": {"enabled": body.enabled, "interval_minutes": body.interval_minutes,
                                                          "notify_score": body.notify_score,
                                                          "notify_min_confidence": body.notify_min_confidence,
                                                          "params": body.params}}})
        state.reload()
        return {"ok": True}

    @app.post("/api/radar/performance")
    def performance(body: CsvIn):
        try:
            n = import_performance_csv(db().conn, body.text)
        except ValueError as exc:
            raise HTTPException(400, str(exc)) from None
        return {"rows": n}

    @app.get("/api/radar/export.json")
    def export_json():
        return json.loads(q.json_dumps({"items": q.list_items(db().conn, {}, 100)}))
