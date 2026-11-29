"""Orchestration : chaque vidéo avance étape par étape ; chaque étape est idempotente.

Une vidéo qui échoue est marquée en erreur et la suivante est traitée normalement.
Relancer `clipper run` reprend chaque vidéo là où elle s'était arrêtée.
"""
from __future__ import annotations

import json
import logging
import shutil
from pathlib import Path

from . import ingest
from .bounds import adjust, describe, fix_bounds
from .config import Config
from .cut import cut_clip
from .db import DB, stage_index
from .selection import select_candidates
from .thumbs import make_thumbnail
from .titles import build_description, generate_titles, link_id, source_link
from .transcribe import get_transcriber, load_transcript, transcribe_cached
from .transcript import build_sentences

log = logging.getLogger("clipper.pipeline")

# Libellés affichés pour chaque étape (étape cible -> ce qui est en cours).
STEP_LABELS = {
    "downloaded": "Téléchargement",
    "transcribed": "Transcription",
    "selected": "Sélection des clips",
    "bounded": "Bornes",
    "titled": "Titres",
    "cut": "Découpe",
    "ready": "Miniatures",
}


class Cancelled(Exception):
    """Traitement interrompu à la demande de l'utilisateur."""


def _progress(deps: dict, video, label: str, pct: float | None = None) -> None:
    cb = deps.get("progress")
    if cb:
        cb(video["id"], label, pct)


def _check_cancel(deps: dict) -> None:
    cancel = deps.get("cancel")
    if cancel and cancel():
        raise Cancelled()


def add_local(cfg: Config, db: DB, path: str, title: str | None = None,
              youtube_url: str | None = None) -> tuple[bool, int]:
    """Ajoute un fichier vidéo local. Renvoie (nouvelle ?, id en base)."""
    info = ingest.describe_local(Path(path))
    link = ingest.extract_youtube_id(youtube_url) if youtube_url else None
    if youtube_url and not link:
        raise ValueError(f"URL YouTube non reconnue : {youtube_url}")
    new = db.add_video(info["id"], info["url"], title or info["title"], info["duration"],
                       kind="local", link_youtube_id=link)
    log.info("%s : %s — %s", info["id"], "ajoutée" if new else "déjà connue", title or info["title"])
    return new, db.get_video_by_yt(info["id"])["id"]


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

def step_download(cfg: Config, db: DB, video, **deps) -> None:
    if video["kind"] == "local":
        path, meta = ingest.prepare_local(cfg, video["youtube_id"], video["url"], video["title"],
                                          video["link_youtube_id"])
    else:
        path, meta = ingest.download(cfg, video["youtube_id"], video["url"],
                                     progress=lambda p: _progress(deps, video, "Téléchargement", p))
    db.update_video(video["id"], source_path=str(path),
                    info_path=str(cfg.video_dir(video["youtube_id"]) / "info.json"),
                    title=meta.get("title") or video["title"], channel=meta.get("channel"),
                    duration=meta.get("duration") or video["duration"],
                    upload_date=meta.get("upload_date"))
    db.set_stage(video["id"], "downloaded")


STEP_TRANSCRIBE_LABELS = {"chargement": "Chargement du modèle", "transcription": "Transcription",
                          "alignement": "Alignement des mots", "locuteurs": "Identification des locuteurs",
                          "terminé": "Transcription"}


def step_transcribe(cfg: Config, db: DB, video, transcriber=None, **deps) -> None:
    tr = db.get_transcript(video["id"])
    if tr and Path(tr["path"]).exists():
        db.set_stage(video["id"], "transcribed")
        return
    if transcriber is None and not (cfg.video_dir(video["youtube_id"]) / "transcript.json").exists():
        transcriber = get_transcriber(
            cfg,
            progress=lambda st, p: _progress(deps, video, STEP_TRANSCRIBE_LABELS.get(st, st), p),
            cancel=deps.get("cancel"),
        )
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


def bounds_cfg(cfg: Config) -> dict:
    sc = cfg["selection"]
    return {"margin": cfg["bounds"]["margin"], "min_duration": sc["min_duration"],
            "max_duration": sc["max_duration"]}


def step_bounds(cfg: Config, db: DB, video, **_) -> None:
    """Recale chaque candidat sur des phrases entières + marge ; écarte (avec motif) ceux hors durée."""
    sentences = load_sentences(cfg, db, video)
    bcfg = bounds_cfg(cfg)
    for clip in db.list_clips(video["id"]):
        if clip["status"] != "candidate" or clip["orig_start"] is not None:
            continue  # déjà traité
        b = fix_bounds({"start": clip["start"], "end": clip["end"]}, sentences, bcfg, video["duration"])
        fields = dict(orig_start=clip["start"], orig_end=clip["end"], start=b["start"], end=b["end"],
                      start_index=b["start_index"], end_index=b["end_index"])
        if b["rejection"]:
            fields.update(status="rejected_bounds", status_reason=b["rejection"])
            log.info("Clip %d écarté — %s", clip["id"], b["rejection"])
        db.update_clip(clip["id"], **fields)
    db.set_stage(video["id"], "bounded")


def step_titles(cfg: Config, db: DB, video, call=None, **_) -> None:
    todo = [c for c in db.active_clips(video["id"]) if not c["titles"]]
    if todo:
        sentences = load_sentences(cfg, db, video)

        def on_cost(res):
            db.add_cost(video["id"], "titles", res.model, res.usd, res.input_tokens, res.output_tokens,
                        res.cache_read_tokens, res.cache_write_tokens)

        kwargs = {"call": call} if call else {}
        result = generate_titles(cfg, video, todo, sentences, on_cost=on_cost, **kwargs)
        for clip in todo:
            r = result.get(clip["id"])
            if not r:
                raise RuntimeError(f"Claude n'a pas rendu de titres pour le clip {clip['id']}")
            db.update_clip(clip["id"], titles=json.dumps(r["titles"], ensure_ascii=False),
                           chosen_title=r["titles"][0],
                           description=build_description(r["description"], cfg, video, clip["start"]),
                           tags=json.dumps(r["tags"], ensure_ascii=False), thumb_text=r["thumb_text"])
    db.set_stage(video["id"], "titled")


def clip_work_dir(cfg: Config, video, clip) -> Path:
    """Un dossier par jeu de bornes : un ajustement produit de nouveaux fichiers, sans écraser."""
    tag = f"{int(round(clip['start'] * 1000))}_{int(round(clip['end'] * 1000))}"
    return cfg.video_dir(video["youtube_id"]) / "clips" / str(clip["id"]) / tag


def build_clip_video(cfg: Config, db: DB, video, clip) -> Path:
    out = clip_work_dir(cfg, video, clip) / "clip.mp4"
    cut_clip(Path(video["source_path"]), out, clip["start"], clip["end"], cfg["cut"])
    db.update_clip(clip["id"], video_path=str(out))
    return out


def build_clip_thumbnail(cfg: Config, db: DB, video, clip, frame_index: int | None = None) -> Path:
    thumb, frames, idx = make_thumbnail(Path(video["source_path"]), clip_work_dir(cfg, video, clip),
                                        clip["start"], clip["end"], clip["thumb_text"] or "",
                                        cfg["thumbnail"], frame_index)
    db.update_clip(clip["id"], thumb_path=str(thumb), frame_index=idx,
                   frames=json.dumps([str(f) for f in frames]))
    return thumb


def apply_adjustment(cfg: Config, db: DB, clip_id: int, d_start: float, d_end: float) -> str | None:
    """Décale début/fin (revue), puis redécoupe et refait la miniature. Renvoie une erreur ou None."""
    clip = db.get_clip(clip_id)
    video = db.get_video(clip["video_id"])
    start, end, err = adjust(clip["start"], clip["end"], d_start, d_end, bounds_cfg(cfg), video["duration"])
    if err:
        return err
    if (start, end) == (clip["start"], clip["end"]):
        return None
    old_dir = clip_work_dir(cfg, video, clip)
    desc = clip["description"] or ""
    # Le lien source de la description suit le nouveau début.
    if link_id(video):
        desc = desc.replace(source_link(link_id(video), clip["start"]), source_link(link_id(video), start))
    db.update_clip(clip_id, start=start, end=end, description=desc, video_path=None, thumb_path=None)
    clip = db.get_clip(clip_id)
    build_clip_video(cfg, db, video, clip)
    build_clip_thumbnail(cfg, db, video, clip, clip["frame_index"])
    if old_dir.exists() and old_dir != clip_work_dir(cfg, video, clip):
        shutil.rmtree(old_dir, ignore_errors=True)
    log.info("Clip %d ajusté : %s", clip_id, describe(start, end))
    return None


def step_cut(cfg: Config, db: DB, video, **deps) -> None:
    clips = db.active_clips(video["id"])
    for n, clip in enumerate(clips, 1):
        if clip["video_path"] and Path(clip["video_path"]).exists():
            continue
        _check_cancel(deps)
        _progress(deps, video, f"Découpe du clip {n}/{len(clips)}", 100.0 * (n - 1) / len(clips))
        log.info("%s : clip %d/%d %s", video["youtube_id"], n, len(clips), describe(clip["start"], clip["end"]))
        build_clip_video(cfg, db, video, clip)
    db.set_stage(video["id"], "cut")


def step_thumbs(cfg: Config, db: DB, video, **deps) -> None:
    clips = db.active_clips(video["id"])
    for n, clip in enumerate(clips, 1):
        if clip["thumb_path"] and Path(clip["thumb_path"]).exists():
            continue
        _check_cancel(deps)
        _progress(deps, video, f"Miniature {n}/{len(clips)}", 100.0 * (n - 1) / len(clips))
        build_clip_thumbnail(cfg, db, video, clip)
    db.set_stage(video["id"], "ready")


# Étape cible -> fonction qui y mène.
STEPS = [("downloaded", step_download), ("transcribed", step_transcribe), ("selected", step_select),
         ("bounded", step_bounds), ("titled", step_titles), ("cut", step_cut), ("ready", step_thumbs)]


def process_video(cfg: Config, db: DB, video_id: int, until: str | None = None, **deps) -> bool:
    """Fait avancer une vidéo jusqu'au bout (ou jusqu'à l'étape `until`). False en cas d'échec (journalisé)."""
    steps = STEPS if until is None else STEPS[: [t for t, _ in STEPS].index(until) + 1]
    for target, fn in steps:
        video = db.get_video(video_id)
        if stage_index(video["stage"]) >= stage_index(target):
            continue
        try:
            _check_cancel(deps)
            _progress(deps, video, STEP_LABELS[target], None)
            fn(cfg, db, video, **deps)
        except Exception as exc:  # une vidéo en échec ne bloque pas les autres
            if not isinstance(exc, Cancelled) and not (deps.get("cancel") and deps["cancel"]()):
                msg = ingest.explain_error(exc) if target == "downloaded" else str(exc)
                log.error("%s : échec à l'étape « %s » — %s", video["youtube_id"], target, msg)
                log.debug("Détail", exc_info=True)
                db.set_error(video_id, f"{target}: {msg}")
                return False
            log.warning("%s : traitement interrompu (reprendra à l'étape « %s »)",
                        video["youtube_id"], STEP_LABELS[target])
            db.update_video(video_id, error="interrompu par l'utilisateur")
            raise Cancelled()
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
