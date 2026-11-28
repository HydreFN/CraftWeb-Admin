"""Orchestration : chaque vidéo avance étape par étape ; chaque étape est idempotente.

Une vidéo qui échoue est marquée en erreur et la suivante est traitée normalement.
Relancer `clipper run` reprend chaque vidéo là où elle s'était arrêtée.
"""
from __future__ import annotations

import json
import logging
from pathlib import Path

from . import ingest
from .config import Config
from .db import DB, stage_index
from .selection import select_candidates
from .transcribe import load_transcript, transcribe_cached
from .transcript import build_sentences

log = logging.getLogger("clipper.pipeline")


def add_url(cfg: Config, db: DB, url: str, expand=None) -> tuple[int, int, int]:
    """Ajoute les vidéos d'une URL. Renvoie (nouvelles, déjà connues, ignorées car trop courtes)."""
    min_dur = cfg["ingest"]["min_source_duration"]
    expand = expand or (lambda u: ingest.expand_url(u, cfg["ingest"]))
    new = known = short = 0
    for v in expand(url):
        if v.get("duration") and v["duration"] < min_dur:
            short += 1
            log.info("%s : ignorée (%.0f s < %d s)", v["id"], v["duration"], min_dur)
            continue
        if db.add_video(v["id"], v["url"], v.get("title"), v.get("duration")):
            new += 1
            log.info("%s : ajoutée — %s", v["id"], v.get("title") or "")
        else:
            known += 1
            log.info("%s : déjà connue, ignorée", v["id"])
    return new, known, short


# ── Étapes ──────────────────────────────────────────────────

def step_download(cfg: Config, db: DB, video, **_) -> None:
    path, meta = ingest.download(cfg, video["youtube_id"], video["url"])
    db.update_video(video["id"], source_path=str(path),
                    info_path=str(cfg.video_dir(video["youtube_id"]) / "info.json"),
                    title=meta.get("title") or video["title"], channel=meta.get("channel"),
                    duration=meta.get("duration") or video["duration"],
                    upload_date=meta.get("upload_date"))
    db.set_stage(video["id"], "downloaded")


def step_transcribe(cfg: Config, db: DB, video, transcriber=None, **_) -> None:
    tr = db.get_transcript(video["id"])
    if tr and Path(tr["path"]).exists():
        db.set_stage(video["id"], "transcribed")
        return
    path, data = transcribe_cached(cfg, video["youtube_id"], Path(video["source_path"]), transcriber)
    db.save_transcript(video["id"], str(path), data.get("engine", "?"), data.get("language"), len(data["words"]))
    db.set_stage(video["id"], "transcribed")


def load_sentences(cfg: Config, db: DB, video) -> list[dict]:
    tr = db.get_transcript(video["id"])
    data = load_transcript(tr["path"])
    return build_sentences(data["words"], cfg["selection"]["sentence_max_gap"])


def step_select(cfg: Config, db: DB, video, call=None, **_) -> None:
    sentences = load_sentences(cfg, db, video)
    meta = json.loads(Path(video["info_path"]).read_text(encoding="utf-8")) if video["info_path"] else {}

    def on_cost(res):
        db.add_cost(video["id"], "selection", res.model, res.usd, res.input_tokens, res.output_tokens,
                    res.cache_read_tokens, res.cache_write_tokens)

    kwargs = {"call": call} if call else {}
    cands = select_candidates(cfg, video["youtube_id"], sentences, meta, on_cost=on_cost, **kwargs)
    db.replace_candidates(video["id"], cands)
    log.info("%s : %d candidat(s) enregistré(s)", video["youtube_id"], len(cands))
    db.set_stage(video["id"], "selected")


# Étape cible -> fonction qui y mène.
STEPS = [("downloaded", step_download), ("transcribed", step_transcribe), ("selected", step_select)]


def process_video(cfg: Config, db: DB, video_id: int, **deps) -> bool:
    """Fait avancer une vidéo jusqu'au bout. Renvoie False en cas d'échec (déjà journalisé)."""
    for target, fn in STEPS:
        video = db.get_video(video_id)
        if stage_index(video["stage"]) >= stage_index(target):
            continue
        try:
            fn(cfg, db, video, **deps)
        except Exception as exc:  # une vidéo en échec ne bloque pas les autres
            log.error("%s : échec à l'étape « %s » — %s", video["youtube_id"], target, exc)
            log.debug("Détail", exc_info=True)
            db.set_error(video_id, f"{target}: {exc}")
            return False
    return True


def run_all(cfg: Config, db: DB, only: list[int] | None = None, **deps) -> tuple[int, int]:
    """Traite toutes les vidéos non terminées. Renvoie (réussies, échouées)."""
    ok = ko = 0
    for v in db.list_videos():
        if only and v["id"] not in only:
            continue
        if stage_index(v["stage"]) >= stage_index(STEPS[-1][0]):
            continue
        log.info("── %s : %s", v["youtube_id"], v["title"] or "")
        if process_video(cfg, db, v["id"], **deps):
            ok += 1
        else:
            ko += 1
    return ok, ko
