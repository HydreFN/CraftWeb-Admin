"""Viral Score sur 100 et indice de confiance.

Composantes (maximum de points) :
    sujet        20  popularité du sujet dans les tendances relevées (Google Trends, Twitch, Kick, YouTube)
    croissance   20  vues par heure, normalisées par la taille du créateur (ou relevés successifs)
    engagement   15  (j'aime + 2 × commentaires) / vues
    fraîcheur    10  âge de la vidéo (demi-vie de 3 jours) ; un direct en cours vaut 10
    clipping     20  analyse IA des moments si disponible, sinon estimation sur la durée et le format
    concurrence  10  nombre de vidéos récentes sur le même sujet dans les résultats relevés
    niche         5  correspondance avec le profil (niches, jeux, chaînes) et l'apprentissage

Règle d'équité : une composante incalculable (statistique masquée, plateforme qui ne la fournit
pas, profil vide) est retirée du calcul au lieu de valoir zéro :
    score = 100 × points obtenus / points possibles parmi les composantes calculables
La confiance mesure la part du score fondée sur des données réelles :
    confiance = Σ (maximum × qualité) / 100, qualité = 1 (mesure), 0,6 (estimation), 0,3 (heuristique)
Le score est une estimation, jamais une garantie de viralité.
"""
from __future__ import annotations

import math
import time

from .topics import TrendIndex, main_topic, norm, term_matches

MAX = {"topic": 20, "velocity": 20, "engagement": 15, "freshness": 10, "clipping": 20, "competition": 10,
       "niche": 5}
LABELS = {"topic": "Popularité du sujet", "velocity": "Croissance des vues", "engagement": "Engagement",
          "freshness": "Fraîcheur", "clipping": "Potentiel de clipping", "competition": "Faible concurrence",
          "niche": "Compatibilité avec ta niche"}

TIERS = [(90, "Exceptionnel"), (80, "Très élevé"), (70, "Élevé"), (50, "Moyen"), (0, "Faible")]


def tier(score: float | None) -> str:
    if score is None:
        return "—"
    return next(label for limit, label in TIERS if score >= limit)


def clamp(x: float, lo: float = 0.0, hi: float = 1.0) -> float:
    return max(lo, min(hi, x))


def n(x: float) -> str:
    """12345.6 -> '12 346' (espace fine insécable comme séparateur des milliers)."""
    return f"{x:,.0f}".replace(",", "\u202f")


def _c(points: float | None, quality: float, basis: str) -> dict:
    return {"points": None if points is None else round(points, 1), "quality": quality, "basis": basis}


# ── Composantes ─────────────────────────────────────────────

def c_topic(item: dict, index: TrendIndex) -> dict:
    if not index:
        return _c(None, 0, "aucune tendance relevée (aucune source disponible)")
    w, t = index.match(f"{item.get('title') or ''} {' '.join(item.get('tags') or [])} {item.get('game') or ''}")
    if not t:
        return _c(0, 1, "aucun sujet tendance détecté dans le titre ou les tags")
    src = {"google_trends": "Google Trends", "twitch": "Twitch", "kick": "Kick", "youtube_tags": "Tendances YouTube",
           "hashtags": "hashtags"}.get(t["source"], t["source"])
    detail = f" ({t['label']})" if t.get("label") else ""
    return _c(MAX["topic"] * clamp(w), 1, f"« {t['term']} » en tendance sur {src}{detail}")


def c_velocity(item: dict, snapshots: list[dict], now: float) -> dict:
    if item["kind"] == "live":
        v = item.get("viewer_count")
        if v is None:
            return _c(None, 0, "spectateurs indisponibles")
        # 10 spectateurs -> 0, ~30 000 -> 20 (échelle logarithmique)
        return _c(MAX["velocity"] * clamp((math.log10(v + 1) - 1) / 3.5), 1, f"{n(v)} spectateurs en direct")
    views = item.get("views")
    if views is None or not item.get("published_at"):
        return _c(None, 0, "nombre de vues indisponible")
    # Croissance réelle si deux relevés espacés d'au moins 30 min, sinon moyenne depuis la publication.
    pts = sorted((s for s in snapshots if s.get("views") is not None), key=lambda s: s["ts"])
    measured = False
    if len(pts) >= 2 and pts[-1]["ts"] - pts[0]["ts"] >= 1800:
        dv, dt = pts[-1]["views"] - pts[0]["views"], (pts[-1]["ts"] - pts[0]["ts"]) / 3600
        vph, measured = max(0.0, dv / dt), True
    else:
        vph = views / max(1.0, (now - item["published_at"]) / 3600)
    size = item.get("channel_size")
    how = "mesurée entre deux relevés" if measured else "moyenne depuis la publication"
    if size:
        # Attendu : ~2 % des abonnés par jour. Rapport 0,1 -> 0 pt, 1 -> 10, 10 -> 20.
        expected = max(5.0, 0.02 * size / 24)
        perf = vph / expected
        pts_ = MAX["velocity"] * clamp((math.log10(max(perf, 1e-6)) + 1) / 2)
        return _c(pts_, 1 if measured else 0.8,
                  f"{n(vph)} vues/h ({how}), {perf:.1f}× l'attendu pour {n(size)} abonnés")
    # Taille inconnue : échelle absolue 10 vues/h -> 0, 10 000 vues/h -> 20.
    pts_ = MAX["velocity"] * clamp((math.log10(vph + 1) - 1) / 3)
    return _c(pts_, 0.6, f"{n(vph)} vues/h ({how}) ; taille du créateur inconnue")


def c_engagement(item: dict) -> dict:
    views, likes, comments = item.get("views"), item.get("likes"), item.get("comments")
    if not views or likes is None:
        return _c(None, 0, "j'aime ou vues indisponibles sur cette plateforme")
    rate = (likes + 2 * (comments or 0)) / views
    return _c(MAX["engagement"] * clamp(rate / 0.08), 1 if comments is not None else 0.8,
              f"taux d'engagement {rate * 100:.1f} % (8 % ou plus = maximum)")


def c_freshness(item: dict, now: float) -> dict:
    if item["kind"] == "live":
        return _c(MAX["freshness"], 1, "direct en cours")
    if not item.get("published_at"):
        return _c(None, 0, "date de publication inconnue")
    hours = max(0.0, (now - item["published_at"]) / 3600)
    return _c(MAX["freshness"] * 0.5 ** (hours / 72), 1, f"publiée il y a {_age(hours)}")


def c_clipping(item: dict, analysis: dict | None) -> dict:
    moments = (analysis or {}).get("moments") or []
    if moments:
        top = sorted((m.get("score") or 0 for m in moments), reverse=True)[:3]
        return _c(MAX["clipping"] * clamp(sum(top) / len(top) / 100), 1,
                  f"{len(moments)} moments détectés par l'analyse de la transcription")
    if (analysis or {}).get("clip_potential") is not None:
        return _c(MAX["clipping"] * clamp(analysis["clip_potential"] / 100), 0.3,
                  "estimation IA sur le titre et la description (contenu non visionné)")
    d = item.get("duration_s")
    if item["kind"] == "live":
        return _c(MAX["clipping"] * 0.6, 0.3, "direct : rediffusion à surveiller")
    if not d:
        return _c(None, 0, "durée inconnue")
    if d <= 180:
        base, why = 0.2, "format court, déjà découpé"
    elif d < 600:
        base, why = 0.4, "vidéo courte"
    elif d < 1800:
        base, why = 0.65, "vidéo moyenne"
    elif d <= 4 * 3600:
        base, why = 0.85, "contenu long (podcast, stream, interview)"
    else:
        base, why = 0.75, "très long contenu"
    if item["kind"] == "vod":
        base, why = min(1.0, base + 0.1), why + ", rediffusion de stream"
    return _c(MAX["clipping"] * base, 0.3, f"estimation sur le format : {why} ({_dur(d)})")


def c_competition(item: dict, topic: str | None, supply: dict[str, int]) -> dict:
    if not topic:
        return _c(None, 0, "sujet non identifié")
    n = supply.get(topic, 1)
    pts = {1: 10, 2: 8, 3: 7}.get(n, 5 if n <= 5 else 3 if n <= 10 else 1)
    return _c(pts, 0.6, f"{n} vidéo(s) récente(s) sur « {topic} » parmi les résultats relevés")


def c_niche(item: dict, profile: dict, affinity: dict[str, float]) -> dict:
    niches = [n for n in (profile.get("niches") or []) + (profile.get("games") or []) if n]
    if not niches and not affinity:
        return _c(None, 0, "profil non renseigné (Trend Radar → Profil)")
    text = norm(f"{item.get('title') or ''} {' '.join(item.get('tags') or [])} {item.get('game') or ''}")
    hit = next((n for n in niches if term_matches(n, text)), None)
    learned = sum(w for term, w in affinity.items() if term_matches(term, text))
    pts = (3.5 if hit else 0) + clamp(learned / 5) * 1.5
    if hit:
        why = f"correspond à ta niche « {hit} »"
    elif learned > 0:
        why = "proche des vidéos que tu as retenues"
    else:
        why = "hors de tes niches"
    return _c(min(MAX["niche"], pts), 1, why)


# ── Assemblage ──────────────────────────────────────────────

def compute(item: dict, *, index: TrendIndex, snapshots: list[dict] | None = None, supply: dict | None = None,
            profile: dict | None = None, affinity: dict | None = None, analysis: dict | None = None,
            now: float | None = None) -> dict:
    now = now or time.time()
    topic = main_topic(item, index)
    parts = {
        "topic": c_topic(item, index),
        "velocity": c_velocity(item, snapshots or [], now),
        "engagement": c_engagement(item),
        "freshness": c_freshness(item, now),
        "clipping": c_clipping(item, analysis),
        "competition": c_competition(item, topic, supply or {}),
        "niche": c_niche(item, profile or {}, affinity or {}),
    }
    avail = {k: v for k, v in parts.items() if v["points"] is not None}
    possible = sum(MAX[k] for k in avail)
    score = round(100 * sum(v["points"] for v in avail.values()) / possible) if possible else None
    confidence = round(sum(MAX[k] * v["quality"] for k, v in avail.items()))
    for k, v in parts.items():
        v["max"], v["label"] = MAX[k], LABELS[k]
    return {"score": score, "confidence": confidence, "tier": tier(score), "topic": topic, "parts": parts,
            "reason": explain(parts)}


def explain(parts: dict) -> str:
    """Justification courte : les deux meilleures composantes (en proportion) et la plus faible."""
    avail = [(k, v) for k, v in parts.items() if v["points"] is not None]
    if not avail:
        return "Données insuffisantes pour justifier une recommandation."
    ranked = sorted(avail, key=lambda kv: kv[1]["points"] / kv[1]["max"], reverse=True)
    strong = [v["basis"] for _, v in ranked[:2] if v["points"] / v["max"] >= 0.5]
    weak = ranked[-1][1] if ranked[-1][1]["points"] / ranked[-1][1]["max"] < 0.3 else None
    text = " ; ".join(strong) if strong else "Aucun point fort marqué"
    if weak:
        text += f". Point faible : {weak['basis']}"
    return text[0].upper() + text[1:] + "."


def _age(hours: float) -> str:
    if hours < 1:
        return f"{int(hours * 60)} min"
    if hours < 48:
        return f"{hours:.0f} h"
    return f"{hours / 24:.0f} jours"


def _dur(s: float) -> str:
    h, m = int(s // 3600), int(s % 3600 // 60)
    return f"{h} h {m:02d}" if h else f"{m} min"
