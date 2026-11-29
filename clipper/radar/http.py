"""Appels réseau du Trend Radar : cache SQLite, nouvelles tentatives, quotas.

- Cache : une réponse identique (même URL, mêmes paramètres) est réutilisée pendant
  sa durée de validité, ce qui économise le quota et accélère l'interface.
- Erreurs : 429 et 5xx sont retentés avec attente croissante ; les autres erreurs
  remontent sous forme d'exceptions explicites en français.
- Quota YouTube : chaque appel a un coût en unités (documenté par Google) ; le
  budget journalier (remis à zéro à minuit, heure du Pacifique) n'est jamais dépassé.
"""
from __future__ import annotations

import hashlib
import json
import logging
import sqlite3
import time
from datetime import datetime
from zoneinfo import ZoneInfo

import httpx

from .store import now

log = logging.getLogger("clipper.radar")

PACIFIC = ZoneInfo("America/Los_Angeles")
USER_AGENT = "Clipper-TrendRadar/1.0 (application de bureau)"


class SourceError(RuntimeError):
    """Erreur d'une source (message destiné à l'utilisateur)."""


class MissingCredentials(SourceError):
    pass


class QuotaExceeded(SourceError):
    pass


def pacific_day(ts: float | None = None) -> str:
    return datetime.fromtimestamp(ts or time.time(), PACIFIC).strftime("%Y-%m-%d")


class Quota:
    """Compteur d'unités par fournisseur et par jour (heure du Pacifique pour YouTube)."""

    def __init__(self, conn: sqlite3.Connection, provider: str, daily_budget: int):
        self.conn, self.provider, self.budget = conn, provider, int(daily_budget)

    def used(self) -> int:
        row = self.conn.execute("SELECT units FROM radar_quota WHERE provider = ? AND day = ?",
                                (self.provider, pacific_day())).fetchone()
        return int(row[0]) if row else 0

    def remaining(self) -> int:
        return max(0, self.budget - self.used())

    def spend(self, units: int) -> None:
        """Réserve `units` ou lève QuotaExceeded (avant l'appel : on ne dépasse jamais)."""
        if units > self.remaining():
            raise QuotaExceeded(f"budget {self.provider} du jour atteint ({self.used()}/{self.budget} unités) ; "
                                "reprise après minuit, heure du Pacifique")
        self.conn.execute(
            "INSERT INTO radar_quota (provider, day, units) VALUES (?, ?, ?) "
            "ON CONFLICT(provider, day) DO UPDATE SET units = units + excluded.units",
            (self.provider, pacific_day(), units))
        self.conn.commit()

    def refund(self, units: int) -> None:
        self.conn.execute("UPDATE radar_quota SET units = MAX(0, units - ?) WHERE provider = ? AND day = ?",
                          (units, self.provider, pacific_day()))
        self.conn.commit()


class Http:
    """Client HTTP avec cache. `transport` est injectable pour les tests (httpx.MockTransport)."""

    def __init__(self, conn: sqlite3.Connection, transport: httpx.BaseTransport | None = None,
                 retries: int = 3, backoff: float = 1.5):
        self.conn = conn
        self.retries = retries
        self.backoff = backoff
        self.client = httpx.Client(timeout=20, transport=transport, headers={"User-Agent": USER_AGENT},
                                   follow_redirects=True)

    # ── Cache ───────────────────────────────────────────────

    @staticmethod
    def cache_key(url: str, params: dict | None, salt: str = "") -> str:
        raw = json.dumps([url, sorted((params or {}).items()), salt], default=str)
        return hashlib.sha256(raw.encode()).hexdigest()

    def cache_get(self, key: str):
        row = self.conn.execute("SELECT body, expires FROM radar_cache WHERE key = ?", (key,)).fetchone()
        if row and row[1] > now():
            return json.loads(row[0])
        return None

    def cache_put(self, key: str, body, ttl: float) -> None:
        self.conn.execute("INSERT OR REPLACE INTO radar_cache (key, expires, body) VALUES (?, ?, ?)",
                          (key, now() + ttl, json.dumps(body)))
        self.conn.commit()

    def purge(self) -> None:
        self.conn.execute("DELETE FROM radar_cache WHERE expires < ?", (now(),))
        self.conn.commit()

    # ── Requêtes ────────────────────────────────────────────

    def request(self, method: str, url: str, *, params: dict | None = None, headers: dict | None = None,
                data: dict | None = None, ttl: float = 0, cache_salt: str = "", as_text: bool = False,
                quota: Quota | None = None, cost: int = 0, source: str = "source"):
        """Requête avec cache (si ttl > 0), quota (réservé avant, rendu si l'appel échoue) et nouvelles tentatives."""
        key = self.cache_key(url, params, cache_salt) if ttl > 0 else None
        if key:
            cached = self.cache_get(key)
            if cached is not None:
                return cached
        if quota and cost:
            quota.spend(cost)
        last_exc: Exception | None = None
        for attempt in range(self.retries + 1):
            try:
                r = self.client.request(method, url, params=params, headers=headers, data=data)
            except httpx.HTTPError as exc:
                last_exc = SourceError(f"{source} injoignable ({exc.__class__.__name__}) — connexion Internet ?")
            else:
                if r.status_code == 429 or r.status_code >= 500:
                    wait = float(r.headers.get("Retry-After") or self.backoff * (2 ** attempt))
                    last_exc = SourceError(f"{source} : trop de requêtes ou erreur serveur ({r.status_code})")
                    if attempt < self.retries:
                        time.sleep(min(wait, 30))
                        continue
                    break
                if r.status_code in (401, 403):
                    if quota and cost:
                        quota.refund(cost)
                    raise SourceError(_auth_message(source, r))
                if r.status_code >= 400:
                    if quota and cost:
                        quota.refund(cost)
                    raise SourceError(f"{source} : requête refusée ({r.status_code}) {_detail(r)}")
                body = r.text if as_text else r.json()
                if key:
                    self.cache_put(key, body, ttl)
                return body
            if attempt < self.retries:
                time.sleep(self.backoff * (2 ** attempt))
        if quota and cost:
            quota.refund(cost)
        raise last_exc or SourceError(f"{source} : échec de la requête")

    def get(self, url: str, **kw):
        return self.request("GET", url, **kw)

    def post(self, url: str, **kw):
        return self.request("POST", url, **kw)


def _detail(r: httpx.Response) -> str:
    try:
        j = r.json()
    except ValueError:
        return r.text[:200]
    err = j.get("error") if isinstance(j, dict) else None
    if isinstance(err, dict):
        return err.get("message", "")[:200]
    return str(j.get("message", ""))[:200] if isinstance(j, dict) else ""


def _auth_message(source: str, r: httpx.Response) -> str:
    detail = _detail(r)
    if "quota" in detail.lower():
        return f"{source} : quota de l'API dépassé pour aujourd'hui ({detail})"
    return f"{source} : clé API refusée ou absente ({r.status_code}) {detail}".strip()
