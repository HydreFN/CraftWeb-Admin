"""Sélection des clips candidats par Claude.

Claude reçoit la transcription en phrases numérotées et renvoie des indices de
phrase (début, fin) : le clip démarre et finit donc toujours sur une frontière
de phrase, et aucun horodatage ne peut être inventé.
"""
from __future__ import annotations

import json
import logging
from pathlib import Path

from .config import Config
from .llm import LLMError, LLMResult, call_json, render_prompt
from .transcript import fmt_ts, format_for_llm

log = logging.getLogger("clipper.selection")

SCHEMA = {
    "type": "object",
    "properties": {
        "candidates": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "start_index": {"type": "integer"},
                    "end_index": {"type": "integer"},
                    "topic": {"type": "string"},
                    "score": {"type": "integer"},
                    "reason": {"type": "string"},
                },
                "required": ["start_index", "end_index", "topic", "score", "reason"],
                "additionalProperties": False,
            },
        }
    },
    "required": ["candidates"],
    "additionalProperties": False,
}


# ── Découpage en blocs ──────────────────────────────────────

def estimate_tokens(text: str) -> int:
    """Estimation grossière (≈ 3,5 caractères par jeton en français)."""
    return int(len(text) / 3.5) + 1


def make_chunks(sentences: list[dict], scfg: dict) -> list[tuple[int, int]]:
    """Renvoie des plages d'indices [premier, dernier] qui se recouvrent.

    Une seule plage si la transcription tient dans `chunk_max_tokens`.
    """
    if not sentences:
        return []
    if estimate_tokens(format_for_llm(sentences)) <= scfg["chunk_max_tokens"]:
        return [(0, len(sentences) - 1)]
    win = scfg["chunk_minutes"] * 60
    overlap = scfg["chunk_overlap_minutes"] * 60
    if overlap >= win:
        raise ValueError("chunk_overlap_minutes doit être inférieur à chunk_minutes")
    chunks: list[tuple[int, int]] = []
    t0 = sentences[0]["start"]
    end_time = sentences[-1]["end"]
    while True:
        t1 = t0 + win
        first = next(s["i"] for s in sentences if s["end"] > t0)
        last = max(s["i"] for s in sentences if s["start"] < t1)
        chunks.append((first, last))
        if t1 >= end_time or last == len(sentences) - 1:
            break
        t0 = t1 - overlap
    return chunks


# ── Validation de la sortie de Claude ───────────────────────

def parse_candidates(data: dict, sentences: list[dict]) -> tuple[list[dict], list[str]]:
    """Valide la réponse de Claude. Renvoie (candidats valides, motifs des rejets).

    Les entrées invalides sont écartées une à une : une erreur ne fait pas perdre le reste.
    """
    if not isinstance(data, dict) or not isinstance(data.get("candidates"), list):
        raise LLMError("réponse sans liste « candidates »")
    n = len(sentences)
    valid, problems = [], []
    for k, c in enumerate(data["candidates"]):
        if not isinstance(c, dict):
            problems.append(f"#{k} : pas un objet")
            continue
        try:
            a, b = int(c["start_index"]), int(c["end_index"])
            score = int(round(float(c["score"])))
        except (KeyError, TypeError, ValueError):
            problems.append(f"#{k} : champs manquants ou non numériques")
            continue
        if not (0 <= a < n and 0 <= b < n):
            problems.append(f"#{k} : indices {a}–{b} hors transcription (0–{n - 1})")
            continue
        if a > b:
            problems.append(f"#{k} : début {a} après fin {b}")
            continue
        topic = str(c.get("topic") or "").strip()
        if not topic:
            problems.append(f"#{k} : sujet vide")
            continue
        valid.append({
            "start_index": a,
            "end_index": b,
            "start": float(sentences[a]["start"]),
            "end": float(sentences[b]["end"]),
            "topic": topic,
            "score": max(0, min(100, score)),
            "reason": str(c.get("reason") or "").strip(),
        })
    return valid, problems


# ── Fusion et déduplication ─────────────────────────────────

def overlap_ratio(a: dict, b: dict) -> float:
    """Part du clip le plus court recouverte par l'autre (0 à 1)."""
    inter = min(a["end"], b["end"]) - max(a["start"], b["start"])
    shortest = min(a["end"] - a["start"], b["end"] - b["start"])
    if inter <= 0 or shortest <= 0:
        return 0.0
    return inter / shortest


def merge_candidates(cands: list[dict], max_overlap: float, max_n: int) -> list[dict]:
    """Garde les meilleurs candidats sans chevauchement au-delà de `max_overlap`.

    Tri par note décroissante (puis par durée pour départager) : en cas de doublon
    entre deux blocs, c'est la version la mieux notée qui reste.
    """
    kept: list[dict] = []
    for c in sorted(cands, key=lambda x: (-x["score"], x["start"])):
        if all(overlap_ratio(c, k) < max_overlap for k in kept):
            kept.append(c)
        if len(kept) >= max_n:
            break
    return sorted(kept, key=lambda x: x["start"])


# ── Orchestration ───────────────────────────────────────────

def _chapters_text(meta: dict) -> str:
    chapters = meta.get("chapters") or []
    if not chapters:
        return "(aucun chapitre)"
    return "\n".join(f"- {fmt_ts(c.get('start_time', 0))} {c.get('title', '')}" for c in chapters)


def select_candidates(cfg: Config, youtube_id: str, sentences: list[dict], meta: dict,
                      on_cost=None, call=call_json) -> list[dict]:
    """Sélectionne les candidats d'une vidéo. Les réponses par bloc sont mises en cache
    sur disque : un crash au bloc 3 ne refait pas payer les blocs 1 et 2.

    `on_cost(LLMResult)` est appelé après chaque appel payant ; `call` est injectable pour les tests.
    """
    scfg = cfg["selection"]
    prompt_path = cfg.path("prompts_dir") / "selection.md"
    chunks = make_chunks(sentences, scfg)
    vdir = cfg.video_dir(youtube_id)
    total_dur = sentences[-1]["end"] if sentences else 0
    log.info("%s : sélection sur %d bloc(s)", youtube_id, len(chunks))

    all_cands: list[dict] = []
    for n, (first, last) in enumerate(chunks):
        cache = vdir / f"selection_{n}_{first}_{last}.json"
        if cache.exists():
            data = json.loads(cache.read_text(encoding="utf-8"))
            log.info("Bloc %d/%d : réponse en cache", n + 1, len(chunks))
        else:
            prompt = render_prompt(
                prompt_path,
                video_title=meta.get("title") or youtube_id,
                channel=meta.get("channel") or "inconnue",
                video_duration=fmt_ts(total_dur),
                chapters=_chapters_text(meta),
                block_info=(f"Bloc {n + 1} sur {len(chunks)} (phrases {first} à {last}). "
                            "D'autres blocs couvrent le reste de la vidéo."
                            if len(chunks) > 1 else "Transcription complète."),
                min_candidates=scfg["min_candidates"] if len(chunks) == 1 else 2,
                max_candidates=scfg["max_candidates"],
                min_duration=scfg["min_duration"],
                max_duration=scfg["max_duration"],
                min_minutes=f"{scfg['min_duration'] / 60:g}",
                max_minutes=f"{scfg['max_duration'] / 60:g}",
                transcript=format_for_llm(sentences, first, last),
            )
            res: LLMResult = call(prompt, SCHEMA, cfg["llm"]["selection"], cfg["llm"]["pricing"],
                                  fallbacks=cfg["llm"].get("fallbacks", True))
            if on_cost:
                on_cost(res)
            data = res.data
            tmp = cache.with_suffix(".json.part")
            tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
            tmp.replace(cache)
        valid, problems = parse_candidates(data, sentences)
        for p in problems:
            log.warning("Bloc %d : candidat écarté — %s", n + 1, p)
        all_cands += valid

    merged = merge_candidates(all_cands, scfg["max_overlap"], scfg["max_candidates"])
    dropped = len(all_cands) - len(merged)
    if dropped:
        log.info("%s : %d candidat(s) écarté(s) pour chevauchement ou au-delà du maximum", youtube_id, dropped)
    if len(merged) < scfg["min_candidates"]:
        log.warning("%s : seulement %d candidat(s) (minimum souhaité %d)",
                    youtube_id, len(merged), scfg["min_candidates"])
    return merged
