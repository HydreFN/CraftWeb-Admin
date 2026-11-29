"""Analyse IA du Trend Radar.

- Sur métadonnées (vidéo non importée) : potentiel, accroche, titre… mais AUCUN timestamp,
  puisque le contenu n'a pas été vu. Seuls les chapitres écrits par le créateur sont repris tels quels.
- Sur transcription (vidéo importée avec autorisation puis transcrite) : moments précis, avec des
  bornes issues des indices de phrase de la transcription réelle.
"""
from __future__ import annotations

import json
import logging
import re

from ..bounds import with_margin
from ..llm import LLMError, call_json, render_prompt
from ..transcript import fmt_ts, format_for_llm
from .store import loads, now
from .topics import TrendIndex

log = logging.getLogger("clipper.radar")

PLATFORMS = ["youtube_shorts", "tiktok", "instagram_reels", "youtube"]
MOMENT_TYPES = ["moment drôle", "réaction impressionnante", "situation inattendue", "moment émotionnel",
                "action spectaculaire", "révélation", "punchline", "séquence controversée", "moment captivant"]

META_SCHEMA = {
    "type": "object",
    "properties": {
        "clip_potential": {"type": "integer"}, "explanation": {"type": "string"},
        "what_to_look_for": {"type": "array", "items": {"type": "string"}},
        "recommended_platform": {"type": "string", "enum": PLATFORMS},
        "ideal_clip_duration_s": {"type": "integer"}, "hook": {"type": "string"}, "title": {"type": "string"},
        "description": {"type": "string"}, "hashtags": {"type": "array", "items": {"type": "string"}},
        "risks": {"type": "string"},
    },
    "required": ["clip_potential", "explanation", "what_to_look_for", "recommended_platform", "ideal_clip_duration_s",
                 "hook", "title", "description", "hashtags", "risks"],
    "additionalProperties": False,
}

MOMENTS_SCHEMA = {
    "type": "object",
    "properties": {"moments": {"type": "array", "items": {
        "type": "object",
        "properties": {
            "start_index": {"type": "integer"}, "end_index": {"type": "integer"},
            "type": {"type": "string", "enum": MOMENT_TYPES}, "score": {"type": "integer"},
            "hook": {"type": "string"}, "title": {"type": "string"}, "description": {"type": "string"},
            "hashtags": {"type": "array", "items": {"type": "string"}}, "retention": {"type": "integer"},
            "explanation": {"type": "string"}, "platform": {"type": "string", "enum": PLATFORMS[:3]},
        },
        "required": ["start_index", "end_index", "type", "score", "hook", "title", "description", "hashtags",
                     "retention", "explanation", "platform"],
        "additionalProperties": False}}},
    "required": ["moments"],
    "additionalProperties": False,
}

_CHAPTER = re.compile(r"^\s*\(?((?:\d{1,2}:)?\d{1,2}:\d{2})\)?\s*[-–—:]?\s*(.+)$")


def chapters_from_description(desc: str | None) -> list[dict]:
    """Chapitres écrits par le créateur (« 00:00 Intro ») : seule source de timestamps sans analyse."""
    out = []
    for line in (desc or "").splitlines():
        m = _CHAPTER.match(line)
        if m:
            parts = [int(x) for x in m.group(1).split(":")]
            secs = parts[-1] + 60 * parts[-2] + (3600 * parts[0] if len(parts) == 3 else 0)
            out.append({"start": secs, "title": m.group(2).strip()[:120]})
    # YouTube n'affiche des chapitres que s'il y en a au moins 3 et que le premier est à 0:00.
    return out if len(out) >= 3 and out[0]["start"] == 0 else []


def _stats(r) -> str:
    parts = []
    for key, label in (("views", "vues"), ("likes", "j'aime"), ("comments", "commentaires"),
                       ("viewer_count", "spectateurs en direct"), ("channel_size", "abonnés")):
        if r[key] is not None:
            parts.append(f"{r[key]:,} {label}".replace(",", " "))
    return ", ".join(parts) or "aucune statistique disponible"


def clean_hashtags(tags: list) -> list[str]:
    out = []
    for t in tags:
        t = "#" + re.sub(r"[^\w]", "", str(t).lstrip("#"), flags=re.UNICODE)
        if len(t) > 2 and t.lower() not in {x.lower() for x in out}:
            out.append(t)
    return out[:10]


def analyze_metadata(cfg, conn, item_id: int, index: TrendIndex, call=call_json, on_cost=None) -> dict:
    r = conn.execute("SELECT * FROM radar_items WHERE id = ?", (item_id,)).fetchone()
    if not r:
        raise ValueError("vidéo introuvable")
    _, trend = index.match(f"{r['title']} {r['game'] or ''}")
    chapters = chapters_from_description(r["description"])
    prompt = render_prompt(
        cfg.path("prompts_dir") / "radar_metadata.md",
        platform=r["platform"], kind={"vod": "rediffusion de stream", "live": "direct", "short": "format court"}.get(r["kind"], "vidéo"),
        title=r["title"] or "", channel=r["channel_name"] or "inconnu",
        duration=fmt_ts(r["duration_s"]) if r["duration_s"] else "inconnue", stats=_stats(r),
        trends=f"« {trend['term']} » ({trend.get('label') or trend['source']})" if trend else "aucun détecté",
        chapters="\n".join(f"  - {fmt_ts(c['start'])} {c['title']}" for c in chapters) or "aucun",
        description=(r["description"] or "(vide)")[:3000],
    )
    res = call(prompt, META_SCHEMA, cfg["llm"]["radar"], cfg["llm"]["pricing"], fallbacks=cfg["llm"].get("fallbacks", True))
    if on_cost:
        on_cost(res)
    d = res.data
    analysis = {
        "mode": "metadata",
        "clip_potential": max(0, min(100, int(d.get("clip_potential", 0)))),
        "explanation": d.get("explanation", ""), "what_to_look_for": d.get("what_to_look_for", [])[:6],
        "recommended_platform": d.get("recommended_platform"),
        "ideal_clip_duration_s": max(15, min(180, int(d.get("ideal_clip_duration_s", 45)))),
        "hook": d.get("hook", ""), "title": (d.get("title") or "")[:60], "description": d.get("description", ""),
        "hashtags": clean_hashtags(d.get("hashtags", [])), "risks": d.get("risks", ""),
        "chapters": chapters, "note": "Analyse des métadonnées : aucun passage n'a été visionné, donc aucun timestamp.",
    }
    conn.execute("UPDATE radar_items SET analysis = ?, analyzed_at = ? WHERE id = ?",
                 (json.dumps(analysis, ensure_ascii=False), now(), item_id))
    conn.commit()
    return analysis


def parse_moments(data: dict, sentences: list[dict], scfg: dict) -> tuple[list[dict], list[str]]:
    """Valide les moments : indices réels, durée dans les limites, pas de chevauchement."""
    if not isinstance(data, dict) or not isinstance(data.get("moments"), list):
        raise LLMError("réponse sans liste « moments »")
    n = len(sentences)
    valid, problems = [], []
    for k, m in enumerate(data["moments"]):
        try:
            a, b = int(m["start_index"]), int(m["end_index"])
        except (KeyError, TypeError, ValueError):
            problems.append(f"#{k} : indices manquants")
            continue
        if not (0 <= a <= b < n):
            problems.append(f"#{k} : indices {a}–{b} hors transcription")
            continue
        start, end = with_margin(a, b, sentences, 0.25)
        d = end - start
        if not scfg["min_duration"] - 2 <= d <= scfg["max_duration"] + 5:
            problems.append(f"#{k} : durée {d:.0f} s hors limites")
            continue
        if any(not (end <= v["start"] or start >= v["end"]) for v in valid):
            problems.append(f"#{k} : chevauche un autre moment")
            continue
        valid.append({
            "start_index": a, "end_index": b, "start": start, "end": end, "type": m.get("type"),
            "score": max(0, min(100, int(m.get("score", 0)))), "hook": m.get("hook", ""),
            "title": (m.get("title") or "")[:60], "description": m.get("description", ""),
            "hashtags": clean_hashtags(m.get("hashtags", [])), "retention": max(0, min(100, int(m.get("retention", 0)))),
            "explanation": m.get("explanation", ""), "platform": m.get("platform"),
        })
    valid.sort(key=lambda x: -x["score"])
    return valid[: int(scfg["max_moments"])], problems


def analyze_transcript(cfg, conn, video, sentences: list[dict], item_id: int | None, call=call_json,
                       on_cost=None) -> list[dict]:
    """Moments viraux d'une vidéo transcrite. Réponse brute mise en cache (jamais repayée)."""
    scfg = cfg["radar"]["shorts"]
    cache = cfg.video_dir(video["youtube_id"]) / "radar_moments.json"
    if cache.exists():
        data = json.loads(cache.read_text(encoding="utf-8"))
    else:
        prompt = render_prompt(
            cfg.path("prompts_dir") / "radar_moments.md", title=video["title"] or "", platform=video["kind"],
            duration=fmt_ts(sentences[-1]["end"]) if sentences else "?", max_moments=scfg["max_moments"],
            min_duration=scfg["min_duration"], max_duration=scfg["max_duration"],
            transcript=format_for_llm(sentences))
        res = call(prompt, MOMENTS_SCHEMA, cfg["llm"]["radar"], cfg["llm"]["pricing"],
                   fallbacks=cfg["llm"].get("fallbacks", True))
        if on_cost:
            on_cost(res)
        data = res.data
        tmp = cache.with_suffix(".json.part")
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(cache)
    moments, problems = parse_moments(data, sentences, scfg)
    for p in problems:
        log.warning("Moment écarté — %s", p)
    ts = now()
    for m in moments:
        conn.execute(
            "INSERT OR IGNORE INTO radar_moments (item_id, video_id, start, end, start_index, end_index, type, score,"
            " hook, title, description, hashtags, retention, explanation, platform, created_at)"
            " VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (item_id, video["id"], m["start"], m["end"], m["start_index"], m["end_index"], m["type"], m["score"],
             m["hook"], m["title"], m["description"], json.dumps(m["hashtags"], ensure_ascii=False), m["retention"],
             m["explanation"], m["platform"], ts))
    conn.commit()
    return [dict(r) | {"hashtags": loads(r["hashtags"], [])} for r in conn.execute(
        "SELECT * FROM radar_moments WHERE video_id = ? ORDER BY score DESC", (video["id"],))]
