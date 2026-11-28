"""Bornes des clips : recalage sur une frontière de phrase, marge, contrôle de durée."""
from __future__ import annotations

import bisect

from .transcript import fmt_ts


def fmt_duration(seconds: float) -> str:
    m, s = divmod(int(round(seconds)), 60)
    return f"{m} min {s:02d} s"


def snap_start(t: float, sentences: list[dict]) -> int:
    """Indice de la phrase sur laquelle démarrer : celle qui contient `t`, sinon la suivante."""
    starts = [s["start"] for s in sentences]
    k = bisect.bisect_right(starts, t) - 1
    if k >= 0 and sentences[k]["end"] > t:
        return k  # t tombe au milieu de la phrase k : on remonte à son début
    return min(k + 1, len(sentences) - 1)


def snap_end(t: float, sentences: list[dict]) -> int:
    """Indice de la phrase sur laquelle finir : celle qui contient `t`, sinon la précédente."""
    ends = [s["end"] for s in sentences]
    k = bisect.bisect_left(ends, t)
    if k < len(sentences) and sentences[k]["start"] < t:
        return k  # t tombe au milieu de la phrase k : on va jusqu'à sa fin
    return max(k - 1, 0)


def with_margin(first: int, last: int, sentences: list[dict], margin: float,
                media_duration: float | None = None) -> tuple[float, float]:
    """Ajoute `margin` secondes avant la première phrase et après la dernière,
    sans mordre sur la phrase voisine (au plus jusqu'au milieu du silence)."""
    s, e = sentences[first]["start"], sentences[last]["end"]
    start = s - margin
    if first > 0:
        start = max(start, (sentences[first - 1]["end"] + s) / 2)
    end = e + margin
    if last + 1 < len(sentences):
        end = min(end, (e + sentences[last + 1]["start"]) / 2)
    start = max(0.0, start)
    if media_duration:
        end = min(end, media_duration)
    return round(start, 3), round(end, 3)


def check_duration(start: float, end: float, min_d: float, max_d: float) -> str | None:
    """None si la durée est acceptable, sinon le motif du rejet en français."""
    d = end - start
    if d < min_d:
        return f"trop court : {fmt_duration(d)} < {fmt_duration(min_d)}"
    if d > max_d:
        return f"trop long : {fmt_duration(d)} > {fmt_duration(max_d)}"
    return None


def fix_bounds(cand: dict, sentences: list[dict], cfg_bounds: dict,
               media_duration: float | None = None) -> dict:
    """Calcule les bornes définitives d'un candidat.

    Renvoie {"start", "end", "start_index", "end_index", "rejection"} ; `rejection`
    vaut None si le clip est accepté, sinon le motif.
    """
    first = snap_start(cand["start"], sentences)
    last = snap_end(cand["end"], sentences)
    if last < first:
        return {"start": cand["start"], "end": cand["end"], "start_index": first, "end_index": last,
                "rejection": "aucune phrase complète entre les bornes"}
    start, end = with_margin(first, last, sentences, cfg_bounds["margin"], media_duration)
    reason = check_duration(start, end, cfg_bounds["min_duration"], cfg_bounds["max_duration"])
    return {"start": start, "end": end, "start_index": first, "end_index": last, "rejection": reason}


def adjust(start: float, end: float, d_start: float, d_end: float, cfg_bounds: dict,
           media_duration: float | None = None) -> tuple[float, float, str | None]:
    """Ajustement manuel (pas de 1 s depuis la revue) : pas de recalage, l'humain décide.

    Renvoie (début, fin, erreur) ; en cas d'erreur, les bornes d'origine sont renvoyées.
    """
    ns, ne = round(max(0.0, start + d_start), 3), round(end + d_end, 3)
    if media_duration:
        ne = min(ne, media_duration)
    if ne <= ns:
        return start, end, "la fin doit être après le début"
    reason = check_duration(ns, ne, cfg_bounds["min_duration"], cfg_bounds["max_duration"])
    if reason:
        return start, end, reason
    return ns, ne, None


def describe(start: float, end: float) -> str:
    return f"{fmt_ts(start)}–{fmt_ts(end)} ({fmt_duration(end - start)})"
