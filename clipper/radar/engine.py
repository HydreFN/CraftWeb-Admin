"""Moteur du Trend Radar : relève les tendances, découvre les vidéos, calcule les scores.

Un « scan » :
  1. relève les tendances (Google Trends RSS, jeux Twitch, catégories Kick, tags des tendances YouTube) ;
  2. découvre des vidéos candidates par catégorie (YouTube, rediffusions Twitch, directs Twitch/Kick) ;
  3. enregistre chaque vidéo et un relevé de ses statistiques (pour mesurer la croissance au scan suivant) ;
  4. calcule le Viral Score et la confiance de toutes les vidéos récentes.
Chaque source est indépendante : une clé manquante ou un quota atteint n'empêche pas les autres.
"""
from __future__ import annotations

import json
import logging
import math
import sqlite3
import statistics
import time
from datetime import datetime, timedelta, timezone

from . import categories as cats
from .http import Http, MissingCredentials, Quota, QuotaExceeded, SourceError
from .providers.google_trends import GoogleTrends
from .providers.kick import Kick
from .providers.twitch import Twitch
from .providers.youtube import YouTube
from .scoring import compute, n
from .store import loads, now
from .topics import TrendIndex, hashtags, keyphrases, log_weights, norm, rank_weights, term_matches, top_hashtags

log = logging.getLogger("clipper.radar")

WINDOWS = {"1h": 3600, "24h": 86400, "7d": 7 * 86400, "30d": 30 * 86400}
TWITCH_PERIOD = {"1h": "day", "24h": "day", "7d": "week", "30d": "month"}

# Plateformes sans accès officiel exploitable : affichées avec la raison, jamais simulées.
UNAVAILABLE = {
    "tiktok": ("TikTok", "Aucune API publique de tendances : la TikTok Research API est réservée aux chercheurs "
                         "agréés et l'API Display ne donne accès qu'à ses propres vidéos."),
    "instagram": ("Instagram Reels", "L'API Graph exige un compte professionnel relié à une Page Facebook, une "
                                     "application validée par Meta et limite la recherche à 30 hashtags par semaine. "
                                     "Non intégrée dans cette version."),
}
PLATFORMS = {
    "youtube": "YouTube", "shorts": "YouTube Shorts", "twitch": "Twitch", "kick": "Kick",
    "google_trends": "Google Trends", "tiktok": "TikTok", "instagram": "Instagram Reels",
}


def rcfg(cfg) -> dict:
    return cfg.get("radar", {})


def env_keys() -> dict:
    import os

    return {k: os.environ.get(k) for k in ("YOUTUBE_API_KEY", "TWITCH_CLIENT_ID", "TWITCH_CLIENT_SECRET",
                                           "KICK_CLIENT_ID", "KICK_CLIENT_SECRET")}


class Radar:
    """Accès aux sources et aux tables. `transport` permet d'injecter de fausses réponses HTTP en test."""

    def __init__(self, cfg, conn: sqlite3.Connection, transport=None, keys: dict | None = None):
        self.cfg, self.conn = cfg, conn
        self.r = rcfg(cfg)
        self.http = Http(conn, transport=transport, retries=int(self.r.get("retries", 3)),
                         backoff=float(self.r.get("backoff", 1.5)))
        self.keys = keys if keys is not None else env_keys()
        self.yt_quota = Quota(conn, "youtube", int(self.r.get("youtube_daily_budget", 6000)))
        ttl = self.r.get("cache_minutes", {})
        self.ttl = {k: 60 * float(ttl.get(k, d)) for k, d in
                    (("trending", 30), ("search", 120), ("live", 5), ("rss", 30), ("vod", 30))}

    # ── Fournisseurs (créés à la demande ; clé absente -> MissingCredentials) ──

    def youtube(self) -> YouTube:
        return YouTube(self.http, self.keys.get("YOUTUBE_API_KEY"), self.yt_quota, self.ttl["trending"],
                       self.ttl["search"])

    def twitch(self) -> Twitch:
        return Twitch(self.http, self.keys.get("TWITCH_CLIENT_ID"), self.keys.get("TWITCH_CLIENT_SECRET"),
                      self.ttl["live"], self.ttl["vod"])

    def kick(self) -> Kick:
        return Kick(self.http, self.keys.get("KICK_CLIENT_ID"), self.keys.get("KICK_CLIENT_SECRET"), self.ttl["live"])

    def gtrends(self) -> GoogleTrends:
        return GoogleTrends(self.http, self.ttl["rss"])

    def source_status(self) -> dict:
        """État de configuration de chaque plateforme (sans appel réseau)."""
        k = self.keys
        return {
            "youtube": {"name": "YouTube", "ready": bool(k.get("YOUTUBE_API_KEY")),
                        "needs": "Clé API YouTube Data v3 (gratuite)",
                        "quota": {"used": self.yt_quota.used(), "budget": self.yt_quota.budget}},
            "shorts": {"name": "YouTube Shorts", "ready": bool(k.get("YOUTUBE_API_KEY")),
                       "needs": "Même clé que YouTube (vidéos de 3 min ou moins)"},
            "twitch": {"name": "Twitch", "ready": bool(k.get("TWITCH_CLIENT_ID") and k.get("TWITCH_CLIENT_SECRET")),
                       "needs": "Client ID + secret d'une application dev.twitch.tv (gratuits)"},
            "kick": {"name": "Kick", "ready": bool(k.get("KICK_CLIENT_ID") and k.get("KICK_CLIENT_SECRET")),
                     "needs": "Client ID + secret d'une application kick.com (gratuits) ; directs uniquement"},
            "google_trends": {"name": "Google Trends", "ready": True, "needs": "Aucune clé (flux RSS public)"},
            **{pid: {"name": name, "ready": False, "unavailable": True, "needs": why}
               for pid, (name, why) in UNAVAILABLE.items()},
        }

    # ── Scan ───────────────────────────────────────────────

    def scan(self, params: dict, progress=None, cancel=None, auto: bool = False) -> dict:
        p = normalize_params(self.cfg, params)
        status: dict[str, dict] = {}
        started = now()
        scan_id = self.conn.execute("INSERT INTO radar_scans (ts, params, auto) VALUES (?, ?, ?)",
                                    (started, json.dumps(p), int(auto))).lastrowid
        self.conn.commit()

        def step(label, pct):
            if progress:
                progress(label, pct)
            if cancel and cancel():
                raise InterruptedError("scan interrompu")

        def guard(src: str, fn):
            try:
                out = fn()
                status.setdefault(src, {"ok": True})
                return out
            except MissingCredentials as exc:
                status[src] = {"ok": False, "missing": True, "message": str(exc)}
            except QuotaExceeded as exc:
                status[src] = {"ok": False, "quota": True, "message": str(exc)}
            except SourceError as exc:
                status[src] = {"ok": False, "message": str(exc)}
                log.warning("%s", exc)
            except (KeyError, ValueError, TypeError) as exc:  # réponse inattendue de l'API
                status[src] = {"ok": False, "message": f"réponse inattendue ({exc.__class__.__name__}: {exc})"}
                log.warning("%s : réponse inattendue — %s", src, exc)
            return None

        platforms = set(p["platforms"])
        trends: list[dict] = []
        candidates: list[dict] = []
        selected = [c for c in (cats.get(self.cfg, cid) for cid in p["categories"]) if c]

        # 1. Tendances
        step("Google Trends", 5)
        if "google_trends" in platforms:
            for region in p["regions"]:
                rows = guard("google_trends", lambda: self.gtrends().daily(region)) or []
                w = log_weights({r["term"]: r["traffic"] or 0 for r in rows})
                trends += [{"source": "google_trends", "term": r["term"], "weight": w.get(r["term"], 0.1),
                            "value": r["traffic"], "label": r["label"], "region": region, "url": r["url"]}
                           for r in rows]

        twitch_game_ids: dict[str, str] = {}
        if "twitch" in platforms:
            step("Twitch : jeux et directs", 15)

            def twitch_trends():
                tw = self.twitch()
                top = tw.top_games(100)
                for g in top:
                    twitch_game_ids[norm(g["name"])] = g["id"]
                viewers: dict[str, int] = {}
                for g in top[:int(self.r.get("twitch_top_games_viewers", 12))]:
                    streams = tw.streams(g["id"], first=100)
                    viewers[g["name"]] = sum(s["viewer_count"] or 0 for s in streams)
                w = log_weights(viewers)
                rk = rank_weights([g["name"] for g in top])
                return [{"source": "twitch", "term": g["name"], "weight": w.get(g["name"], rk[g["name"]] * 0.6),
                         "value": viewers.get(g["name"]),
                         "label": (f"{n(viewers[g['name']])} spectateurs (100 premiers directs)"
                                   if g["name"] in viewers else f"n°{i + 1} des jeux Twitch"),
                         "region": None, "url": f"https://www.twitch.tv/directory/category/{g['id']}"}
                        for i, g in enumerate(top[:50])]
            trends += guard("twitch", twitch_trends) or []

        if "kick" in platforms:
            step("Kick : directs", 25)

            def kick_trends():
                streams = self.kick().livestreams(languages=p["languages"] or None, limit=1000)
                viewers: dict[str, int] = {}
                for s in streams:
                    if s["game"]:
                        viewers[s["game"]] = viewers.get(s["game"], 0) + (s["viewer_count"] or 0)
                w = log_weights(viewers)
                top = sorted(viewers.items(), key=lambda kv: -kv[1])[:40]
                return streams, [{"source": "kick", "term": name, "weight": w[name], "value": v,
                                  "label": f"{n(v)} spectateurs sur Kick", "region": None,
                                  "url": "https://kick.com/browse"} for name, v in top]
            res = guard("kick", kick_trends)
            if res:
                kick_streams, kick_tr = res
                trends += kick_tr
                wanted = {norm(g) for c in selected for g in c["games"]} | {norm(g) for g in p["games"]}
                pool = [s for s in kick_streams if not wanted or norm(s["game"] or "") in wanted]
                candidates += sorted(pool, key=lambda s: -(s["viewer_count"] or 0))[:20]

        # 2. Candidats YouTube
        if platforms & {"youtube", "shorts"}:
            step("YouTube : tendances", 35)
            yt_items: list[dict] = []
            for region in p["regions"]:
                cat_ids = sorted({c["youtube_category"] for c in selected if c.get("youtube_category")}) or [None]
                for cid in cat_ids:
                    yt_items += guard("youtube", lambda: self.youtube().trending(region, cid)) or []
            # Tags fréquents des vidéos tendance = signal de sujet
            tag_count: dict[str, int] = {}
            for it in yt_items:
                for t in {norm(x) for x in (it.get("tags") or []) if 3 <= len(x) <= 40}:
                    tag_count[t] = tag_count.get(t, 0) + 1
            tw_ = log_weights({t: n for t, n in tag_count.items() if n >= 2})
            trends += [{"source": "youtube_tags", "term": t, "weight": w * 0.8, "value": tag_count[t],
                        "label": f"{tag_count[t]} vidéos tendance", "region": None, "url": None}
                       for t, w in tw_.items()]
            candidates += yt_items

            # Recherches ciblées (100 unités chacune), plafonnées par scan et par le budget du jour
            queries = []
            for c in selected:
                queries += [(k, c) for k in c["keywords"]]
            queries += [(g, None) for g in p["games"]]
            # Arrondi (heure, ou 5 min pour « 1 h ») : sinon la clé de cache change à chaque seconde
            # et chaque scan repaierait 100 unités par recherche.
            step_s = 300 if p["window"] == "1h" else 3600
            after_ts = (now() - WINDOWS[p["window"]]) // step_s * step_s
            after = datetime.fromtimestamp(after_ts, timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            max_searches = int(self.r.get("max_searches_per_scan", 4))
            reserve = int(self.r.get("youtube_reserve_units", 300))
            for i, (q, c) in enumerate(queries[:max_searches]):
                if self.yt_quota.remaining() < 100 + reserve:
                    status["youtube"] = {"ok": False, "quota": True,
                                         "message": "budget YouTube du jour presque atteint : recherches suspendues"}
                    break
                step(f"YouTube : recherche « {q} »", 40 + i * 5)
                dur = "long" if (c and c.get("long_only")) or p["long_only"] else "any"
                yt = guard("youtube", lambda: self.youtube().search(
                    q, p["regions"][0] if p["regions"] else None, (p["languages"] or [None])[0], after, dur,
                    (c or {}).get("youtube_category")))
                candidates += yt or []

        # 3. Candidats Twitch (rediffusions = contenu clippable, directs = tendance)
        if "twitch" in platforms and status.get("twitch", {}).get("ok", True):
            step("Twitch : rediffusions", 60)
            names = {g for c in selected for g in c["games"]} | set(p["games"])
            if any(c.get("top_games") for c in selected) or (not names and "all" in p["categories"]):
                names |= {t["term"] for t in trends if t["source"] == "twitch"}
                names = set(sorted(names)[:8]) if len(names) > 8 else names

            def twitch_candidates():
                tw = self.twitch()
                ids = {norm(n): twitch_game_ids[norm(n)] for n in names if norm(n) in twitch_game_ids}
                missing = [n for n in names if norm(n) not in ids]
                for g in tw.games_by_name(missing):
                    ids[norm(g["name"])] = g["id"]
                out = []
                lang = (p["languages"] or [None])[0]
                for gid in list(ids.values())[:10]:
                    out += tw.videos(gid, TWITCH_PERIOD[p["window"]], lang, first=30)
                    out += tw.streams(gid, lang, first=10)
                return out
            candidates += guard("twitch", twitch_candidates) or []

        # 4. Tailles des chaînes YouTube (abonnés) pour normaliser la croissance
        step("YouTube : tailles des chaînes", 75)
        yt_cands = [c for c in candidates if c["platform"] == "youtube"]
        if yt_cands and "youtube" not in {k for k, v in status.items() if not v.get("ok")}:
            sizes = guard("youtube", lambda: self.youtube().channel_sizes([c["channel_id"] for c in yt_cands])) or {}
            for c in yt_cands:
                c["channel_size"] = sizes.get(c["channel_id"])
        if "shorts" not in platforms:
            candidates = [c for c in candidates if not (c["platform"] == "youtube" and c["kind"] == "short")]
        if "youtube" not in platforms:
            candidates = [c for c in candidates if not (c["platform"] == "youtube" and c["kind"] != "short")]

        # 5. Enregistrement
        step("Enregistrement et calcul des scores", 85)
        ts = now()
        for t in trends:
            self.conn.execute("INSERT INTO radar_trends (scan_id, source, term, weight, value, label, region, url, ts)"
                              " VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                              (scan_id, t["source"], t["term"], t["weight"], t.get("value"), t.get("label"),
                               t.get("region"), t.get("url"), ts))
        cat_by_item = assign_categories(candidates, selected, p["games"])
        new_ids = [self.upsert(c, cat_by_item.get(id(c), []), ts) for c in dedupe(candidates)]
        self.conn.commit()
        self.rescore()
        for src in ("tiktok", "instagram"):
            if src in platforms:
                status[src] = {"ok": False, "unavailable": True, "message": UNAVAILABLE[src][1]}
        self.conn.execute("UPDATE radar_scans SET n_items = ?, sources = ? WHERE id = ?",
                          (len(new_ids), json.dumps(status, ensure_ascii=False), scan_id))
        self.conn.commit()
        self.http.purge()
        step("Terminé", 100)
        log.info("Trend Radar : %d vidéo(s), %d tendance(s) relevées", len(new_ids), len(trends))
        return {"scan_id": scan_id, "items": len(new_ids), "trends": len(trends), "sources": status}

    # ── Stockage ───────────────────────────────────────────

    def upsert(self, c: dict, categories: list[str], ts: float) -> int:
        key = f"{c['platform']}:{c['external_id']}"
        row = self.conn.execute("SELECT id, categories FROM radar_items WHERE key = ?", (key,)).fetchone()
        cats_ = sorted(set(loads(row["categories"], []) if row else []) | set(categories))
        fields = {k: c.get(k) for k in ("platform", "kind", "external_id", "url", "title", "description",
                                        "channel_name", "channel_id", "views", "likes", "comments", "viewer_count",
                                        "duration_s", "published_at", "language", "region", "thumbnail", "game",
                                        "license")}
        if c.get("channel_size") is not None:
            fields["channel_size"] = c["channel_size"]
        fields["tags"] = json.dumps(c.get("tags") or [], ensure_ascii=False)
        fields["categories"] = json.dumps(cats_)
        fields["last_seen"] = ts
        if row:
            sets = ", ".join(f"{k} = ?" for k in fields)
            self.conn.execute(f"UPDATE radar_items SET {sets} WHERE id = ?", (*fields.values(), row["id"]))
            item_id = row["id"]
        else:
            fields.update(key=key, first_seen=ts)
            cols = ", ".join(fields)
            item_id = self.conn.execute(f"INSERT INTO radar_items ({cols}) VALUES ({', '.join('?' * len(fields))})",
                                        tuple(fields.values())).lastrowid
        self.conn.execute("INSERT INTO radar_snapshots (item_id, ts, views, viewer_count, likes, comments, channel_size)"
                          " VALUES (?, ?, ?, ?, ?, ?, ?)",
                          (item_id, ts, c.get("views"), c.get("viewer_count"), c.get("likes"), c.get("comments"),
                           c.get("channel_size")))
        return item_id

    def trend_index(self, hours: float = 24) -> TrendIndex:
        rows = self.conn.execute("SELECT source, term, weight, label FROM radar_trends WHERE ts >= ?",
                                 (now() - hours * 3600,)).fetchall()
        return TrendIndex([dict(r) for r in rows])

    def rescore(self, days: float | None = None) -> int:
        """Recalcule score, confiance et droits de toutes les vidéos vues récemment."""
        days = days or float(self.r.get("keep_days", 14))
        rows = self.conn.execute("SELECT * FROM radar_items WHERE last_seen >= ?", (now() - days * 86400,)).fetchall()
        index = self.trend_index()
        items = [row_to_item(r) for r in rows]
        supply = supply_by_topic(items, index)
        profile = self.r.get("profile") or {}
        affinity = learned_affinity(self.conn)
        own = own_channels(profile)
        for r, it in zip(rows, items):
            snaps = [dict(s) for s in self.conn.execute(
                "SELECT ts, views FROM radar_snapshots WHERE item_id = ? ORDER BY ts", (r["id"],))]
            analysis = loads(r["analysis"], None)
            moments = self.conn.execute("SELECT score FROM radar_moments WHERE item_id = ?", (r["id"],)).fetchall()
            if moments:
                analysis = dict(analysis or {}, moments=[{"score": m["score"]} for m in moments])
            res = compute(it, index=index, snapshots=snaps, supply=supply, profile=profile, affinity=affinity,
                          analysis=analysis)
            rights = r["rights"]
            if rights not in ("confirmed",):
                rights = rights_for(it, own)
            self.conn.execute("UPDATE radar_items SET score = ?, confidence = ?, breakdown = ?, reason = ?, rights = ?"
                              " WHERE id = ?", (res["score"], res["confidence"], json.dumps(res, ensure_ascii=False),
                                                res["reason"], rights, r["id"]))
        self.conn.commit()
        return len(rows)


# ── Fonctions utilitaires ───────────────────────────────────

def normalize_params(cfg, params: dict) -> dict:
    r = rcfg(cfg)
    prof = r.get("profile") or {}
    aud = prof.get("audience") or {}
    p = {
        "platforms": params.get("platforms") or ["youtube", "twitch", "kick", "google_trends"],
        "categories": params.get("categories") or ["all"],
        "regions": [x.upper() for x in (params.get("regions") or [aud.get("country") or "FR"]) if x],
        "languages": [x.lower() for x in (params.get("languages") or [aud.get("language") or "fr"]) if x],
        "window": params.get("window") if params.get("window") in WINDOWS else "7d",
        "games": [g for g in (params.get("games") or []) if g],
        "long_only": bool(params.get("long_only")),
    }
    return p


def dedupe(items: list[dict]) -> list[dict]:
    seen, out = set(), []
    for it in items:
        k = (it["platform"], it["external_id"])
        if k not in seen and it.get("external_id"):
            seen.add(k)
            out.append(it)
    return out


def assign_categories(items: list[dict], selected: list[dict], games: list[str]) -> dict[int, list[str]]:
    """Catégories Clipper d'une vidéo, d'après son titre, ses tags, son jeu et sa catégorie YouTube."""
    out: dict[int, list[str]] = {}
    for it in items:
        text = norm(f"{it.get('title') or ''} {' '.join(it.get('tags') or [])} {it.get('game') or ''}")
        found = []
        for c in selected:
            if c["id"] == "all":
                found.append("all")
                continue
            words = c["keywords"] + c["games"]
            if any(term_matches(w, text) for w in words) or \
               (c.get("youtube_category") and it.get("category_id") == c["youtube_category"]) or \
               (c.get("top_games") and it["platform"] in ("twitch", "kick")):
                found.append(c["id"])
        if any(term_matches(g, text) for g in games):
            found.append("gaming")
        out[id(it)] = found or ["all"]
    return out


def row_to_item(r) -> dict:
    d = dict(r)
    d["tags"] = loads(d.get("tags"), [])
    return d


def supply_by_topic(items: list[dict], index: TrendIndex) -> dict[str, int]:
    from .topics import main_topic

    cutoff = now() - 7 * 86400
    counts: dict[str, int] = {}
    for it in items:
        if (it.get("published_at") or 0) < cutoff and it["kind"] != "live":
            continue
        t = main_topic(it, index)
        if t:
            counts[t] = counts.get(t, 0) + 1
    return counts


def own_channels(profile: dict) -> set[str]:
    ch = profile.get("channels") or {}
    out = set()
    for plat in ("youtube", "twitch", "kick"):
        for c in ch.get(plat) or []:
            out.add(f"{plat}:{str(c).strip().lower().lstrip('@')}")
    return out


def rights_for(it: dict, own: set[str]) -> str:
    """own : chaîne de l'utilisateur ; cc : licence Creative Commons (YouTube) ; unknown : autorisation requise."""
    plat = it["platform"]
    for ident in (it.get("channel_id"), it.get("channel_name")):
        if ident and f"{plat}:{str(ident).strip().lower().lstrip('@')}" in own:
            return "own"
    if plat == "youtube" and it.get("license") == "creativeCommon":
        return "cc"
    return "unknown"


def learned_affinity(conn) -> dict[str, float]:
    return {r[0]: r[1] for r in conn.execute("SELECT term, weight FROM radar_feedback WHERE weight > 0")}


def record_feedback(conn, item: dict, weight: float) -> None:
    """Apprentissage : renforce les mots du titre/jeu d'une vidéo retenue (ou affaiblit si poids négatif)."""
    terms = {t for t in keyphrases(f"{item.get('title') or ''} {item.get('game') or ''}") if len(t) >= 4}
    if item.get("game"):
        terms.add(norm(item["game"]))
    ts = now()
    for t in list(terms)[:12]:
        conn.execute("INSERT INTO radar_feedback (term, weight, updated_at) VALUES (?, ?, ?) "
                     "ON CONFLICT(term) DO UPDATE SET weight = MIN(10, MAX(-5, weight + excluded.weight)), "
                     "updated_at = excluded.updated_at", (t, weight, ts))
    conn.commit()


def import_performance_csv(conn, text: str) -> int:
    """Importe des performances réelles (CSV : titre;vues[;duree_moyenne]) pour affiner les recommandations."""
    import csv
    import io

    sample = text[:2000]
    try:
        delimiter = csv.Sniffer().sniff(sample, delimiters=";,\t").delimiter
    except csv.Error:
        delimiter = ";" if ";" in sample else "\t" if "\t" in sample else ","
    rows = list(csv.reader(io.StringIO(text), delimiter=delimiter))
    if rows and not any(ch.isdigit() for ch in "".join(rows[0][1:2])):
        rows = rows[1:]  # en-tête
    data = []
    for r in rows:
        if len(r) < 2:
            continue
        try:
            views = float(str(r[1]).replace(" ", "").replace(" ", "").replace(",", "."))
        except ValueError:
            continue
        if views > 0 and r[0].strip():
            data.append((r[0].strip(), views))
    if len(data) < 2:
        raise ValueError("au moins deux lignes « titre;vues » sont nécessaires")
    med = statistics.median(v for _, v in data)
    for title, views in data:
        delta = max(-2.0, min(2.0, math.log10(views / med)))
        record_feedback(conn, {"title": title}, delta)
    return len(data)
