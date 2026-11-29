"""Lectures pour le tableau de bord : filtres, classements, sujets émergents, graphiques.

Tout est calculé à partir des données réellement relevées ; quand il n'y en a pas assez,
la section l'indique au lieu d'afficher des valeurs.
"""
from __future__ import annotations

import json
import statistics

from . import categories as cats
from .engine import WINDOWS, learned_affinity
from .scoring import tier
from .store import loads, now
from .topics import norm, term_matches, top_hashtags

RIGHTS_LABELS = {"own": "Ta chaîne", "cc": "Creative Commons (attribution)", "confirmed": "Autorisation confirmée",
                 "unknown": "Autorisation requise"}


def item_json(r, favorites: set[int] | None = None, moments: int | None = None) -> dict:
    b = loads(r["breakdown"], {}) or {}
    analysis = loads(r["analysis"], None)
    return {
        "id": r["id"], "platform": r["platform"], "kind": r["kind"], "url": r["url"], "title": r["title"],
        "channel": r["channel_name"], "channel_size": r["channel_size"], "views": r["views"],
        "viewer_count": r["viewer_count"], "likes": r["likes"], "comments": r["comments"],
        "duration": r["duration_s"], "published_at": r["published_at"], "language": r["language"],
        "region": r["region"], "thumbnail": r["thumbnail"], "game": r["game"],
        "categories": loads(r["categories"], []), "score": r["score"], "confidence": r["confidence"],
        "tier": tier(r["score"]), "reason": r["reason"], "parts": b.get("parts"), "topic": b.get("topic"),
        "rights": r["rights"], "rights_label": RIGHTS_LABELS.get(r["rights"], r["rights"]),
        "license": r["license"], "favorite": bool(favorites and r["id"] in favorites),
        "analysis": analysis, "analyzed_at": r["analyzed_at"], "video_id": r["video_id"],
        "moments": moments, "first_seen": r["first_seen"], "last_seen": r["last_seen"],
    }


def favorites_set(conn) -> set[int]:
    return {r[0] for r in conn.execute("SELECT item_id FROM radar_favorites")}


def moments_count(conn) -> dict[int, int]:
    return {r[0]: r[1] for r in conn.execute(
        "SELECT item_id, COUNT(*) FROM radar_moments WHERE item_id IS NOT NULL GROUP BY item_id")}


def list_items(conn, f: dict, limit: int = 20) -> list[dict]:
    """Vidéos filtrées, triées par Viral Score."""
    where, args = ["dismissed = 0", "score IS NOT NULL", "last_seen >= ?"], [now() - 14 * 86400]
    if f.get("platforms"):
        plats = []
        for p in f["platforms"]:
            if p == "shorts":
                plats.append("(platform = 'youtube' AND kind = 'short')")
            elif p == "youtube":
                plats.append("(platform = 'youtube' AND kind != 'short')")
            else:
                plats.append(f"platform = '{p}'" if p in ("twitch", "kick") else "0")
        where.append("(" + " OR ".join(plats) + ")")
    if f.get("kinds"):
        where.append(f"kind IN ({','.join('?' * len(f['kinds']))})")
        args += f["kinds"]
    if f.get("language"):
        where.append("(language = ? OR language IS NULL)")
        args.append(f["language"])
    if f.get("region"):
        where.append("(region = ? OR region IS NULL)")
        args.append(f["region"])
    if f.get("min_views") not in (None, ""):
        where.append("COALESCE(views, viewer_count, 0) >= ?")
        args.append(int(f["min_views"]))
    if f.get("max_views") not in (None, ""):
        where.append("COALESCE(views, viewer_count, 0) <= ?")
        args.append(int(f["max_views"]))
    if f.get("min_duration") not in (None, ""):
        where.append("duration_s >= ?")
        args.append(float(f["min_duration"]) * 60)
    if f.get("max_duration") not in (None, ""):
        where.append("duration_s <= ?")
        args.append(float(f["max_duration"]) * 60)
    if f.get("min_score") not in (None, ""):
        where.append("score >= ?")
        args.append(float(f["min_score"]))
    if f.get("window") in WINDOWS:
        where.append("(published_at >= ? OR kind = 'live')")
        args.append(now() - WINDOWS[f["window"]])
    if f.get("rights"):
        where.append(f"rights IN ({','.join('?' * len(f['rights']))})")
        args += f["rights"]
    if f.get("favorites"):
        where.append("id IN (SELECT item_id FROM radar_favorites)")
    sql = f"SELECT * FROM radar_items WHERE {' AND '.join(where)} ORDER BY score DESC, confidence DESC"
    rows = conn.execute(sql, args).fetchall()
    cat = f.get("category")
    games = [norm(g) for g in f.get("games") or []]
    if cat and cat != "all":
        rows = [r for r in rows if cat in loads(r["categories"], [])]
    if games:
        rows = [r for r in rows if any(term_matches(g, norm(f"{r['title']} {r['game'] or ''}")) for g in games)]
    fav, mom = favorites_set(conn), moments_count(conn)
    return [item_json(r, fav, mom.get(r["id"])) for r in rows[:limit]]


def recommendations(conn, limit: int = 8) -> list[dict]:
    """Recommandations personnalisées : score × affinité apprise (favoris, clips générés, performances importées)."""
    aff = learned_affinity(conn)
    if not aff:
        return []
    rows = conn.execute("SELECT * FROM radar_items WHERE dismissed = 0 AND score IS NOT NULL AND last_seen >= ? "
                        "AND id NOT IN (SELECT item_id FROM radar_favorites)", (now() - 3 * 86400,)).fetchall()
    scored = []
    for r in rows:
        text = norm(f"{r['title']} {r['game'] or ''}")
        bonus = sum(w for t, w in aff.items() if term_matches(t, text))
        if bonus > 0:
            scored.append((r["score"] * (1 + min(bonus, 10) / 10), r))
    scored.sort(key=lambda x: -x[0])
    fav, mom = favorites_set(conn), moments_count(conn)
    return [item_json(r, fav, mom.get(r["id"])) for _, r in scored[:limit]]


def latest_trends(conn, hours: float = 6) -> dict[str, list[dict]]:
    """Dernier relevé de chaque source (temps réel pour Twitch/Kick, horaire pour Google Trends)."""
    out: dict[str, list[dict]] = {}
    for src in ("google_trends", "twitch", "kick", "youtube_tags"):
        last = conn.execute("SELECT MAX(ts) FROM radar_trends WHERE source = ? AND ts >= ?",
                            (src, now() - hours * 3600)).fetchone()[0]
        if not last:
            continue
        rows = conn.execute("SELECT term, weight, value, label, url, region, ts FROM radar_trends "
                            "WHERE source = ? AND ts = ? ORDER BY weight DESC LIMIT 25", (src, last)).fetchall()
        out[src] = [dict(r) for r in rows]
    return out


def emerging_topics(conn, limit: int = 15) -> list[dict]:
    """Termes apparus (ou nettement montés) au dernier relevé par rapport aux 24 h précédentes."""
    last_scan = conn.execute("SELECT MAX(scan_id) FROM radar_trends").fetchone()[0]
    if not last_scan:
        return []
    latest = conn.execute("SELECT source, term, weight, label, ts FROM radar_trends WHERE scan_id = ?",
                          (last_scan,)).fetchall()
    if not latest:
        return []
    t_last = latest[0]["ts"]
    before = {}
    for r in conn.execute("SELECT term, MAX(weight) w FROM radar_trends WHERE ts < ? AND ts >= ? GROUP BY term",
                          (t_last, t_last - 86400)):
        before[norm(r["term"])] = r["w"]
    has_history = bool(before)
    out = []
    for r in latest:
        prev = before.get(norm(r["term"]))
        if prev is None:
            status = "nouveau" if has_history else None
        elif r["weight"] - prev >= 0.15:
            status = "en hausse"
        else:
            continue
        if status:
            out.append({"term": r["term"], "source": r["source"], "label": r["label"], "status": status,
                        "weight": r["weight"]})
    out.sort(key=lambda x: -x["weight"])
    return out[:limit]


def low_competition(conn, limit: int = 10) -> list[dict]:
    """Sujets tendance forts avec peu de vidéos récentes correspondantes dans nos relevés."""
    trends = latest_trends(conn, 24)
    items = conn.execute("SELECT title, game, tags FROM radar_items WHERE last_seen >= ? AND "
                         "(published_at >= ? OR kind = 'live')", (now() - 86400 * 3, now() - 7 * 86400)).fetchall()
    texts = [norm(f"{r['title']} {r['game'] or ''} {' '.join(loads(r['tags'], []))}") for r in items]
    out = []
    for src, rows in trends.items():
        for t in rows:
            if t["weight"] < 0.5:
                continue
            n = sum(1 for tx in texts if term_matches(t["term"], tx))
            if n <= 2:
                out.append({"term": t["term"], "source": src, "label": t["label"], "videos": n, "weight": t["weight"]})
    out.sort(key=lambda x: (x["videos"], -x["weight"]))
    return out[:limit]


def niche_ranking(conn, cfg) -> list[dict]:
    rows = conn.execute("SELECT categories, score FROM radar_items WHERE score IS NOT NULL AND last_seen >= ?",
                        (now() - 3 * 86400,)).fetchall()
    by: dict[str, list[float]] = {}
    for r in rows:
        for c in loads(r["categories"], []):
            by.setdefault(c, []).append(r["score"])
    names = {c["id"]: c["name"] for c in cats.all_categories(cfg)}
    out = []
    for cid, scores in by.items():
        top = sorted(scores, reverse=True)[:10]
        out.append({"id": cid, "name": names.get(cid, cid), "avg_top10": round(sum(top) / len(top), 1),
                    "count": len(scores)})
    return sorted(out, key=lambda x: -x["avg_top10"])


def formats(conn) -> list[dict]:
    """Formats performants : vues par heure médianes par tranche de durée (données relevées, n ≥ 3)."""
    rows = conn.execute("SELECT kind, duration_s, views, published_at FROM radar_items WHERE views IS NOT NULL "
                        "AND published_at IS NOT NULL AND last_seen >= ?", (now() - 7 * 86400,)).fetchall()
    buckets = {"Shorts (≤ 3 min)": [], "3 à 20 min": [], "20 à 60 min": [], "Plus d'1 h": [], "Rediffusions de stream": []}
    t = now()
    for r in rows:
        vph = r["views"] / max(1, (t - r["published_at"]) / 3600)
        d = r["duration_s"] or 0
        key = ("Rediffusions de stream" if r["kind"] == "vod" else "Shorts (≤ 3 min)" if d <= 180
               else "3 à 20 min" if d <= 1200 else "20 à 60 min" if d <= 3600 else "Plus d'1 h")
        buckets[key].append(vph)
    return [{"format": k, "median_vph": round(statistics.median(v)), "n": len(v)} for k, v in buckets.items() if len(v) >= 3]


def growing_creators(conn, limit: int = 10) -> list[dict]:
    """Créateurs dont le nombre d'abonnés (YouTube) a augmenté entre deux relevés espacés d'au moins 6 h."""
    rows = conn.execute("""
        SELECT i.channel_id, i.channel_name, i.platform, MIN(s.ts) t0, MAX(s.ts) t1
        FROM radar_snapshots s JOIN radar_items i ON i.id = s.item_id
        WHERE s.channel_size IS NOT NULL GROUP BY i.channel_id HAVING t1 - t0 >= 21600""").fetchall()
    out = []
    for r in rows:
        first = conn.execute("SELECT s.channel_size FROM radar_snapshots s JOIN radar_items i ON i.id = s.item_id "
                             "WHERE i.channel_id = ? AND s.channel_size IS NOT NULL ORDER BY s.ts LIMIT 1",
                             (r["channel_id"],)).fetchone()[0]
        last = conn.execute("SELECT s.channel_size FROM radar_snapshots s JOIN radar_items i ON i.id = s.item_id "
                            "WHERE i.channel_id = ? AND s.channel_size IS NOT NULL ORDER BY s.ts DESC LIMIT 1",
                            (r["channel_id"],)).fetchone()[0]
        if first and last > first:
            days = (r["t1"] - r["t0"]) / 86400
            out.append({"channel": r["channel_name"], "platform": r["platform"], "from": first, "to": last,
                        "gain_per_day": round((last - first) / days), "pct_per_day": round(100 * (last / first - 1) / days, 2)})
    return sorted(out, key=lambda x: -x["pct_per_day"])[:limit]


def hashtag_ranking(conn, limit: int = 20) -> list[dict]:
    rows = conn.execute("SELECT title, description FROM radar_items WHERE last_seen >= ?", (now() - 86400,)).fetchall()
    return [{"tag": "#" + h, "count": n} for h, n in top_hashtags([dict(r) for r in rows], limit)]


def item_history(conn, item_id: int) -> list[dict]:
    return [dict(r) for r in conn.execute("SELECT ts, views, viewer_count, likes, comments FROM radar_snapshots "
                                          "WHERE item_id = ? ORDER BY ts", (item_id,))]


def trend_history(conn, terms: list[str] | None = None, days: float = 7, top: int = 5) -> list[dict]:
    """Évolution du poids des termes principaux sur les relevés successifs (pour le graphique)."""
    rows = conn.execute("SELECT term, weight, ts FROM radar_trends WHERE ts >= ? ORDER BY ts",
                        (now() - days * 86400,)).fetchall()
    if not rows:
        return []
    if not terms:
        best: dict[str, float] = {}
        for r in rows:
            best[r["term"]] = max(best.get(r["term"], 0), r["weight"])
        terms = [t for t, _ in sorted(best.items(), key=lambda kv: -kv[1])[:top]]
    series = {t: [] for t in terms}
    for r in rows:
        if r["term"] in series:
            series[r["term"]].append({"ts": r["ts"], "weight": round(r["weight"], 3)})
    return [{"term": t, "points": pts} for t, pts in series.items() if pts]


def scans(conn, limit: int = 20) -> list[dict]:
    return [{"id": r["id"], "ts": r["ts"], "params": loads(r["params"], {}), "items": r["n_items"],
             "sources": loads(r["sources"], {}), "auto": bool(r["auto"])}
            for r in conn.execute("SELECT * FROM radar_scans ORDER BY id DESC LIMIT ?", (limit,))]


def json_dumps(x) -> str:
    return json.dumps(x, ensure_ascii=False)
