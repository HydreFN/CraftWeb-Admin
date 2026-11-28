"""Page locale de revue (FastAPI) : une page par vidéo, tout est sauvegardé en SQLite."""
from __future__ import annotations

import json
import logging
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, HTMLResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from jinja2 import Environment, FileSystemLoader, select_autoescape
from pydantic import BaseModel

from .bounds import describe
from .config import Config
from .db import DB
from .pipeline import apply_adjustment, build_clip_thumbnail
from .transcript import fmt_ts

log = logging.getLogger("clipper.review")
HERE = Path(__file__).parent


class StatusIn(BaseModel):
    status: str  # approved | rejected | candidate


class MetaIn(BaseModel):
    titles: list[str] | None = None
    chosen_title: str | None = None
    description: str | None = None
    tags: list[str] | None = None
    thumb_text: str | None = None


class AdjustIn(BaseModel):
    d_start: float = 0
    d_end: float = 0


class FrameIn(BaseModel):
    index: int | None = None  # None = garder l'image, refaire seulement le texte


def clip_json(clip) -> dict:
    """Ce que la page a besoin de savoir d'un clip."""
    frames = json.loads(clip["frames"]) if clip["frames"] else []
    version = clip["updated_at"]
    return {
        "id": clip["id"],
        "status": clip["status"],
        "status_reason": clip["status_reason"],
        "score": clip["score"],
        "topic": clip["topic"],
        "reason": clip["reason"],
        "start": clip["start"],
        "end": clip["end"],
        "range": describe(clip["start"], clip["end"]),
        "start_ts": fmt_ts(clip["start"]),
        "titles": json.loads(clip["titles"]) if clip["titles"] else [],
        "chosen_title": clip["chosen_title"] or "",
        "description": clip["description"] or "",
        "tags": json.loads(clip["tags"]) if clip["tags"] else [],
        "thumb_text": clip["thumb_text"] or "",
        "frame_index": clip["frame_index"],
        "n_frames": len(frames),
        "video_url": f"/media/{clip['id']}/video?v={version}" if clip["video_path"] else None,
        "thumb_url": f"/media/{clip['id']}/thumb?v={version}" if clip["thumb_path"] else None,
        "frame_urls": [f"/media/{clip['id']}/frame/{k}?v={version}" for k in range(len(frames))],
    }


def create_app(cfg: Config) -> FastAPI:
    app = FastAPI(title="Clipper — revue", docs_url=None, redoc_url=None)
    app.mount("/static", StaticFiles(directory=HERE / "static"), name="static")
    env = Environment(loader=FileSystemLoader(HERE / "templates"), autoescape=select_autoescape())

    def db() -> DB:
        # Une connexion par requête : sqlite3 n'aime pas être partagé entre fils d'exécution.
        return DB(cfg.path("db"))

    def get_clip_or_404(d: DB, clip_id: int):
        clip = d.get_clip(clip_id)
        if not clip:
            raise HTTPException(404, "clip introuvable")
        return clip

    @app.get("/", response_class=HTMLResponse)
    def index():
        d = db()
        rows = []
        for v in d.list_videos():
            counts = d.count_clips(v["id"])
            rows.append({"v": v, "counts": counts, "todo": counts.get("candidate", 0)})
        return env.get_template("index.html").render(rows=rows)

    @app.get("/video/{video_id}", response_class=HTMLResponse)
    def video_page(video_id: int):
        d = db()
        v = d.get_video(video_id)
        if not v:
            raise HTTPException(404, "vidéo introuvable")
        clips = [clip_json(c) for c in d.list_clips(video_id) if c["status"] != "rejected_bounds"]
        rejected = [c for c in d.list_clips(video_id) if c["status"] == "rejected_bounds"]
        clips.sort(key=lambda c: (-(c["score"] or 0)))
        return env.get_template("video.html").render(
            # « </ » échappé : un titre contenant </script> ne peut pas casser la page.
            v=v, clips=clips, clips_json=json.dumps(clips, ensure_ascii=False).replace("</", "<\\/"),
            rejected=rejected, describe=describe)

    @app.get("/next")
    def next_video():
        """Ouvre la première vidéo qui a encore des clips à revoir."""
        d = db()
        for v in d.list_videos():
            if d.count_clips(v["id"]).get("candidate"):
                return RedirectResponse(f"/video/{v['id']}")
        return RedirectResponse("/")

    @app.get("/api/clip/{clip_id}")
    def get_clip(clip_id: int):
        return clip_json(get_clip_or_404(db(), clip_id))

    @app.post("/api/clip/{clip_id}/status")
    def set_status(clip_id: int, body: StatusIn):
        if body.status not in ("approved", "rejected", "candidate"):
            raise HTTPException(400, "statut invalide")
        d = db()
        clip = get_clip_or_404(d, clip_id)
        if clip["status"] == "rejected_bounds":
            raise HTTPException(400, "clip écarté pour sa durée")
        if body.status == "approved" and not clip["video_path"]:
            raise HTTPException(400, "le clip n'est pas encore découpé")
        d.update_clip(clip_id, status=body.status)
        return clip_json(d.get_clip(clip_id))

    @app.post("/api/clip/{clip_id}/meta")
    def set_meta(clip_id: int, body: MetaIn):
        d = db()
        get_clip_or_404(d, clip_id)
        fields = {}
        if body.titles is not None:
            titles = [" ".join(t.split()) for t in body.titles]
            if any(len(t) > 100 for t in titles):  # limite dure de YouTube
                raise HTTPException(400, "titre de plus de 100 caractères")
            fields["titles"] = json.dumps(titles, ensure_ascii=False)
        if body.chosen_title is not None:
            t = " ".join(body.chosen_title.split())
            if not t or len(t) > 100:
                raise HTTPException(400, "titre vide ou de plus de 100 caractères")
            fields["chosen_title"] = t
        if body.description is not None:
            if len(body.description) > 5000:
                raise HTTPException(400, "description de plus de 5 000 caractères")
            fields["description"] = body.description
        if body.tags is not None:
            fields["tags"] = json.dumps([t.strip() for t in body.tags if t.strip()], ensure_ascii=False)
        if body.thumb_text is not None:
            fields["thumb_text"] = " ".join(body.thumb_text.split())
        if fields:
            d.update_clip(clip_id, **fields)
        return clip_json(d.get_clip(clip_id))

    @app.post("/api/clip/{clip_id}/adjust")
    def adjust_clip(clip_id: int, body: AdjustIn):
        d = db()
        get_clip_or_404(d, clip_id)
        err = apply_adjustment(cfg, d, clip_id, body.d_start, body.d_end)
        if err:
            raise HTTPException(400, err)
        return clip_json(d.get_clip(clip_id))

    @app.post("/api/clip/{clip_id}/thumbnail")
    def rebuild_thumbnail(clip_id: int, body: FrameIn):
        """Change l'image de fond (un clic sur une vignette) ou réapplique le texte."""
        d = db()
        clip = get_clip_or_404(d, clip_id)
        index = clip["frame_index"] if body.index is None else body.index
        build_clip_thumbnail(cfg, d, d.get_video(clip["video_id"]), clip, index)
        return clip_json(d.get_clip(clip_id))

    def _file(path: str | None) -> FileResponse:
        if not path or not Path(path).exists():
            raise HTTPException(404, "fichier absent")
        return FileResponse(path)  # gère les requêtes partielles (Range) pour le lecteur

    @app.get("/media/{clip_id}/video")
    def media_video(clip_id: int):
        return _file(get_clip_or_404(db(), clip_id)["video_path"])

    @app.get("/media/{clip_id}/thumb")
    def media_thumb(clip_id: int):
        return _file(get_clip_or_404(db(), clip_id)["thumb_path"])

    @app.get("/media/{clip_id}/frame/{k}")
    def media_frame(clip_id: int, k: int):
        clip = get_clip_or_404(db(), clip_id)
        frames = json.loads(clip["frames"]) if clip["frames"] else []
        if not 0 <= k < len(frames):
            raise HTTPException(404, "image absente")
        return _file(frames[k])

    return app
