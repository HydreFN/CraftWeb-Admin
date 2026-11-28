"""Manipulation d'une transcription : mots horodatés -> phrases -> texte pour Claude.

Format d'un mot : {"w": "bonjour", "s": 12.34, "e": 12.71, "spk": "S1"}
Format d'une phrase : {"i": 0, "start": 12.34, "end": 15.02, "spk": "S1", "text": "..."}
"""
from __future__ import annotations

import re

_END = re.compile(r"[.!?…]+[»\"')\]]*$")


def fmt_ts(seconds: float) -> str:
    """12.3 -> '00:12', 3725 -> '1:02:05'."""
    s = int(seconds)
    h, rem = divmod(s, 3600)
    m, sec = divmod(rem, 60)
    return f"{h}:{m:02d}:{sec:02d}" if h else f"{m:02d}:{sec:02d}"


def speaker_label(raw: str | None, mapping: dict[str, str]) -> str:
    """'SPEAKER_00' -> 'S1', dans l'ordre d'apparition. Inconnu -> 'S?'."""
    if not raw:
        return "S?"
    if raw not in mapping:
        mapping[raw] = f"S{len(mapping) + 1}"
    return mapping[raw]


def normalize_words(segments: list[dict]) -> list[dict]:
    """Convertit les segments WhisperX (après alignement et diarisation) en liste de mots.

    Certains mots (nombres, symboles) n'ont pas d'horodatage après alignement :
    on les interpole entre leurs voisins. Le locuteur manquant hérite du précédent.
    """
    mapping: dict[str, str] = {}
    words: list[dict] = []
    for seg in segments:
        seg_spk = seg.get("speaker")
        seg_words = seg.get("words") or []
        if not seg_words and seg.get("text"):
            # Segment non aligné : un seul "mot" couvrant le segment.
            seg_words = [{"word": seg["text"].strip(), "start": seg.get("start"), "end": seg.get("end")}]
        for w in seg_words:
            text = (w.get("word") or "").strip()
            if not text:
                continue
            words.append({
                "w": text,
                "s": w.get("start"),
                "e": w.get("end"),
                "spk": speaker_label(w.get("speaker") or seg_spk, mapping) if (w.get("speaker") or seg_spk) else None,
            })
    _interpolate(words)
    last_spk = "S?"
    for w in words:
        if w["spk"] is None:
            w["spk"] = last_spk
        last_spk = w["spk"]
    return words


def _interpolate(words: list[dict]) -> None:
    """Comble les horodatages manquants par interpolation linéaire."""
    n = len(words)
    i = 0
    while i < n:
        if words[i]["s"] is not None and words[i]["e"] is not None:
            i += 1
            continue
        j = i
        while j < n and (words[j]["s"] is None or words[j]["e"] is None):
            j += 1
        left = words[i - 1]["e"] if i > 0 else (words[j]["s"] if j < n else 0.0)
        right = words[j]["s"] if j < n else left
        step = (right - left) / (j - i + 1) if right > left else 0.0
        for k in range(i, j):
            start = words[k]["s"] if words[k]["s"] is not None else left + step * (k - i)
            end = words[k]["e"] if words[k]["e"] is not None else left + step * (k - i + 1)
            words[k]["s"], words[k]["e"] = round(start, 3), round(max(end, start), 3)
        i = j


def build_sentences(words: list[dict], max_gap: float = 1.5) -> list[dict]:
    """Regroupe les mots en phrases : coupure à la ponctuation finale,
    au changement de locuteur ou après un silence de plus de `max_gap` secondes."""
    sentences: list[dict] = []
    cur: list[dict] = []

    def flush() -> None:
        if cur:
            sentences.append({
                "i": len(sentences),
                "start": cur[0]["s"],
                "end": cur[-1]["e"],
                "spk": cur[0]["spk"],
                "text": " ".join(w["w"] for w in cur),
            })
            cur.clear()

    for w in words:
        if cur and (w["spk"] != cur[-1]["spk"] or w["s"] - cur[-1]["e"] > max_gap):
            flush()
        cur.append(w)
        if _END.search(w["w"]):
            flush()
    flush()
    return sentences


def format_for_llm(sentences: list[dict], first: int = 0, last: int | None = None) -> str:
    """Une ligne par phrase : `[indice] mm:ss S1: texte`."""
    last = len(sentences) - 1 if last is None else last
    return "\n".join(
        f"[{s['i']}] {fmt_ts(s['start'])} {s['spk']}: {s['text']}"
        for s in sentences[first:last + 1]
    )
