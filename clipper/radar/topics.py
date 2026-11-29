"""Sujets : mots-clés, correspondance avec les tendances, hashtags, sujets émergents."""
from __future__ import annotations

import math
import re
import unicodedata
from collections import Counter

STOP = set("""
le la les un une des de du d l et en au aux a à pour par sur dans avec sans ce cet cette ces son sa ses leur leurs
mon ma mes ton ta tes nous vous ils elles il elle on qui que quoi dont où ou mais donc or ni car est sont été être
fait faire plus moins très tout tous toute toutes comme pas ne se y je tu me te lui eux the a an of to in on for
with and or is are was were be by at from this that it its as your you my our vs ft feat official video vidéo
episode épisode ep part partie live full hd 4k new nouveau nouvelle shorts short clip clips best top
""".split())

HASHTAG = re.compile(r"#([\wÀ-ɏ]{2,40})", re.UNICODE)


def norm(text: str) -> str:
    t = unicodedata.normalize("NFKD", text or "").encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9#]+", " ", t).strip()


def tokens(text: str) -> list[str]:
    return [w for w in norm(text).split() if len(w) > 1 and w not in STOP and not w.isdigit()]


def keyphrases(text: str) -> set[str]:
    """Mots et bigrammes significatifs d'un titre (normalisés)."""
    toks = tokens(text)
    return set(toks) | {f"{a} {b}" for a, b in zip(toks, toks[1:])}


def hashtags(text: str) -> list[str]:
    return [h.lower() for h in HASHTAG.findall(text or "")]


def term_matches(term: str, text_norm: str) -> bool:
    """Le terme de tendance (normalisé) apparaît-il en entier dans le texte ?"""
    t = norm(term)
    if not t or len(t) < 3:
        return False
    return re.search(rf"(?<![a-z0-9]){re.escape(t)}(?![a-z0-9])", text_norm) is not None


class TrendIndex:
    """Index des termes tendance de toutes les sources, avec un poids 0..1 par terme."""

    def __init__(self, trends: list[dict]):
        # trends : [{"source", "term", "weight"}] ; on garde le meilleur poids par terme.
        best: dict[str, dict] = {}
        for t in trends:
            key = norm(t["term"])
            if len(key) < 3:
                continue
            if key not in best or t["weight"] > best[key]["weight"]:
                best[key] = t
        self.terms = best

    def __bool__(self) -> bool:
        return bool(self.terms)

    def match(self, text: str) -> tuple[float, dict | None]:
        """(poids du meilleur terme tendance présent dans le texte, terme)."""
        tn = norm(text)
        best_w, best_t = 0.0, None
        for key, t in self.terms.items():
            if t["weight"] > best_w and term_matches(key, tn):
                best_w, best_t = t["weight"], t
        return best_w, best_t


def log_weights(values: dict[str, float]) -> dict[str, float]:
    """Poids relatifs 0..1 sur échelle logarithmique (le plus fort = 1)."""
    vals = {k: v for k, v in values.items() if v and v > 0}
    if not vals:
        return {}
    top = math.log10(max(vals.values()) + 1)
    return {k: (math.log10(v + 1) / top if top > 0 else 1.0) for k, v in vals.items()}


def rank_weights(names: list[str]) -> dict[str, float]:
    """Poids selon le rang (1er = 1, décroissance douce) quand seule la position est connue."""
    return {n: 1.0 / (1 + i * 0.08) for i, n in enumerate(names)}


def top_hashtags(items: list[dict], n: int = 20) -> list[tuple[str, int]]:
    c = Counter()
    for it in items:
        for h in set(hashtags(f"{it.get('title') or ''} {it.get('description') or ''}")):
            c[h] += 1
    return [(h, k) for h, k in c.most_common(n) if k >= 2]


def main_topic(item: dict, index: TrendIndex) -> str | None:
    """Sujet principal : le terme tendance trouvé, sinon le jeu ; None si rien de fiable."""
    _, t = index.match(f"{item.get('title') or ''} {' '.join(item.get('tags') or [])}")
    if t:
        return norm(t["term"])
    if item.get("game"):
        return norm(item["game"])
    return None
