"""Kick Public API (application gratuite sur kick.com : Client ID + secret).

Documentée sur docs.kick.com. Elle expose les directs et les catégories, mais
aucune rediffusion ni clip : Kick sert de signal de tendance (spectateurs en direct).
"""
from __future__ import annotations

from ..http import Http, MissingCredentials
from . import as_int, item, parse_iso_date

TOKEN_URL = "https://id.kick.com/oauth/token"
API = "https://api.kick.com/public/v2"


class Kick:
    name = "Kick"

    def __init__(self, http: Http, client_id: str | None, client_secret: str | None, ttl_live: float = 300):
        if not (client_id and client_secret):
            raise MissingCredentials("Kick : Client ID et secret absents (Réglages → Clés API)")
        self.http, self.client_id, self.secret, self.ttl_live = http, client_id, client_secret, ttl_live

    def _token(self) -> str:
        key = self.http.cache_key(TOKEN_URL, {"client_id": self.client_id}, "kick-token")
        cached = self.http.cache_get(key)
        if cached:
            return cached["access_token"]
        body = self.http.post(TOKEN_URL, data={"client_id": self.client_id, "client_secret": self.secret,
                                               "grant_type": "client_credentials"}, source="Kick")
        expires = int(body.get("expires_in") or 3600)
        self.http.cache_put(key, body, max(60, expires - 120))
        return body["access_token"]

    def _get(self, endpoint: str, params: dict, ttl: float):
        return self.http.get(f"{API}/{endpoint}", params=params, headers={"Authorization": f"Bearer {self._token()}"},
                             ttl=ttl, cache_salt="kick", source="Kick")

    def check(self) -> None:
        self._token()

    def categories(self, names: list[str]) -> list[dict]:
        names = [n for n in names if 3 <= len(n) <= 100]
        if not names:
            return []
        return self._get("categories", {"name": names[:25], "limit": 100}, 86400).get("data", [])

    def livestreams(self, category_ids: list[int] | None = None, languages: list[str] | None = None,
                    limit: int = 1000) -> list[dict]:
        params: dict = {"limit": min(1000, limit)}
        if category_ids:
            params["category_id"] = category_ids[:25]
        if languages:
            params["language_code"] = languages[:25]
        out = []
        for s in self._get("livestreams", params, self.ttl_live).get("data", []):
            cat = s.get("category") or {}
            slug = (s.get("channel") or {}).get("slug")
            user = s.get("broadcaster_user") or {}
            out.append(item(
                platform="kick", kind="live", external_id=str(s.get("id")), url=f"https://kick.com/{slug}" if slug else "https://kick.com",
                title=s.get("title"), channel_name=user.get("username") or slug, channel_id=str(user.get("id") or ""),
                viewer_count=as_int(s.get("viewer_count")), published_at=parse_iso_date(s.get("started_at")),
                language=s.get("language_code"), thumbnail=s.get("thumbnail"), tags=s.get("tags") or [],
                game=cat.get("name")))
        return out
