"""Titres, description, tags et texte de miniature, générés par Claude en un appel par vidéo."""
from __future__ import annotations

import json
import logging
import re

from .config import Config
from .llm import LLMError, call_json, render_prompt
from .transcript import fmt_ts

log = logging.getLogger("clipper.titles")

SCHEMA = {
    "type": "object",
    "properties": {
        "clips": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "clip_id": {"type": "integer"},
                    "titles": {"type": "array", "items": {"type": "string"}},
                    "description": {"type": "string"},
                    "tags": {"type": "array", "items": {"type": "string"}},
                    "thumbnail_text": {"type": "string"},
                },
                "required": ["clip_id", "titles", "description", "tags", "thumbnail_text"],
                "additionalProperties": False,
            },
        }
    },
    "required": ["clips"],
    "additionalProperties": False,
}

MAX_TITLE = 60
N_TITLES = 3
N_TAGS = 10


def shorten(text: str, limit: int = MAX_TITLE) -> str:
    """Coupe proprement à la limite, sur un espace, avec « … »."""
    text = " ".join(text.split())
    if len(text) <= limit:
        return text
    cut = text[: limit - 1].rsplit(" ", 1)[0].rstrip(" ,;:-–")
    return cut + "…"


def clean_tags(tags: list, n: int = N_TAGS) -> list[str]:
    """Tags uniques (insensible à la casse), sans #, 30 caractères max chacun."""
    out, seen = [], set()
    for t in tags:
        t = re.sub(r"\s+", " ", str(t).replace("#", "")).strip()[:30]
        if t and t.lower() not in seen:
            seen.add(t.lower())
            out.append(t)
    return out[:n]


def source_link(youtube_id: str, start: float) -> str:
    return f"https://www.youtube.com/watch?v={youtube_id}&t={int(start)}s"


def link_id(video) -> str | None:
    """Identifiant YouTube à utiliser dans les liens (None pour un fichier local sans origine connue)."""
    keys = video.keys() if hasattr(video, "keys") else []
    if "link_youtube_id" in keys:
        return video["link_youtube_id"]
    return video["youtube_id"]


def build_description(body: str, cfg: Config, video, start: float) -> str:
    """Texte de Claude + pied de description (lien et timecode source) défini dans config.yaml."""
    yid = link_id(video)
    template = cfg["titles"]["description_footer"] if yid else cfg["titles"]["description_footer_local"]
    footer = template.format(
        source_title=video["title"] or "",
        source_url=source_link(yid, start) if yid else "",
        timecode=fmt_ts(start),
        channel=video["channel"] or "",
    )
    keys = video.keys() if hasattr(video, "keys") else []
    attribution = video["attribution"] if "attribution" in keys else None
    if attribution:  # licence Creative Commons : la mention de l'auteur est obligatoire
        footer = f"{footer.strip()}\n{attribution}"
    return f"{body.strip()}\n\n{footer.strip()}"


def parse_titles(data: dict, clip_ids: set[int]) -> tuple[dict[int, dict], list[str]]:
    """Valide la réponse. Renvoie ({clip_id: champs}, avertissements). Corrige ce qui peut l'être."""
    if not isinstance(data, dict) or not isinstance(data.get("clips"), list):
        raise LLMError("réponse sans liste « clips »")
    out: dict[int, dict] = {}
    warnings: list[str] = []
    for item in data["clips"]:
        try:
            cid = int(item["clip_id"])
        except (KeyError, TypeError, ValueError):
            warnings.append("entrée sans clip_id valide ignorée")
            continue
        if cid not in clip_ids:
            warnings.append(f"clip {cid} inconnu ignoré")
            continue
        titles = [" ".join(str(t).split()) for t in item.get("titles") or [] if str(t).strip()]
        if any(len(t) > MAX_TITLE for t in titles):
            warnings.append(f"clip {cid} : titre de plus de {MAX_TITLE} caractères raccourci")
        titles = [shorten(t) for t in titles][:N_TITLES]
        if not titles:
            warnings.append(f"clip {cid} : aucun titre")
            continue
        tags = clean_tags(item.get("tags") or [])
        if len(tags) < N_TAGS:
            warnings.append(f"clip {cid} : {len(tags)} tags au lieu de {N_TAGS}")
        thumb = " ".join(str(item.get("thumbnail_text") or "").split())
        if not 3 <= len(thumb.split()) <= 4:
            warnings.append(f"clip {cid} : texte de miniature de {len(thumb.split())} mots (attendu 3 à 4)")
        out[cid] = {"titles": titles, "description": str(item.get("description") or "").strip(),
                    "tags": tags, "thumb_text": thumb}
    missing = clip_ids - set(out)
    if missing:
        warnings.append(f"clips sans titres : {sorted(missing)}")
    return out, warnings


def _clip_block(clip, sentences: list[dict]) -> str:
    text = " ".join(s["text"] for s in sentences[clip["start_index"]:clip["end_index"] + 1])
    return (f"### Clip {clip['id']}\n"
            f"Sujet : {clip['topic']}\n"
            f"Position dans la vidéo : {fmt_ts(clip['start'])} – {fmt_ts(clip['end'])}\n"
            f"Transcription :\n{text}\n")


def generate_titles(cfg: Config, video, clips: list, sentences: list[dict],
                    on_cost=None, call=call_json) -> dict[int, dict]:
    """Un appel Claude pour tous les clips de la vidéo. Réponse brute mise en cache sur disque."""
    if not clips:
        return {}
    vdir = cfg.video_dir(video["youtube_id"])
    ids = sorted(c["id"] for c in clips)
    cache = vdir / f"titles_{'-'.join(map(str, ids))}.json"
    if cache.exists():
        data = json.loads(cache.read_text(encoding="utf-8"))
        log.info("%s : titres en cache", video["youtube_id"])
    else:
        prompt = render_prompt(
            cfg.path("prompts_dir") / "titles.md",
            video_title=video["title"] or video["youtube_id"],
            channel=video["channel"] or "inconnue",
            n_clips=len(clips),
            max_title=MAX_TITLE,
            n_titles=N_TITLES,
            n_tags=N_TAGS,
            clips="\n".join(_clip_block(c, sentences) for c in clips),
        )
        res = call(prompt, SCHEMA, cfg["llm"]["titles"], cfg["llm"]["pricing"],
                   fallbacks=cfg["llm"].get("fallbacks", True))
        if on_cost:
            on_cost(res)
        data = res.data
        tmp = cache.with_suffix(".json.part")
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(cache)
    result, warnings = parse_titles(data, set(ids))
    for w in warnings:
        log.warning("%s : %s", video["youtube_id"], w)
    return result
