"""Twitch Helix (application gratuite sur dev.twitch.tv : Client ID + secret).

Jeton d'application obtenu par « client credentials » ; limite documentée :
800 points par minute, largement au-delà de nos besoins.
"""
from __future__ import annotations

from ..http import Http, MissingCredentials
from . import as_int, item, parse_iso_date, parse_twitch_duration

TOKEN_URL = "https://id.twitch.tv/oauth2/token"
API = "https://api.twitch.tv/helix"


def _thumb(url: str | None, w: int = 640, h: int = 360) -> str | None:
    if not url:
        return None
    return url.replace("%{width}", str(w)).replace("%{height}", str(h)).replace("{width}", str(w)).replace("{height}", str(h))


class Twitch:
    name = "Twitch"

    def __init__(self, http: Http, client_id: str | None, client_secret: str | None, ttl_live: float = 300,
                 ttl_vod: float = 1800):
        if not (client_id and client_secret):
            raise MissingCredentials("Twitch : Client ID et secret absents (Réglages → Clés API)")
        self.http, self.client_id, self.secret = http, client_id, client_secret
        self.ttl_live, self.ttl_vod = ttl_live, ttl_vod

    def _token(self) -> str:
        key = self.http.cache_key(TOKEN_URL, {"client_id": self.client_id}, "twitch-token")
        cached = self.http.cache_get(key)
        if cached:
            return cached["access_token"]
        body = self.http.post(TOKEN_URL, data={"client_id": self.client_id, "client_secret": self.secret,
                                               "grant_type": "client_credentials"}, source="Twitch")
        self.http.cache_put(key, body, max(60, int(body.get("expires_in", 3600)) - 120))
        return body["access_token"]

    def _get(self, endpoint: str, params: dict, ttl: float):
        headers = {"Client-Id": self.client_id, "Authorization": f"Bearer {self._token()}"}
        return self.http.get(f"{API}/{endpoint}", params=params, headers=headers, ttl=ttl, cache_salt="tw",
                             source="Twitch")

    def check(self) -> None:
        self._token()

    def top_games(self, first: int = 100) -> list[dict]:
        return self._get("games/top", {"first": min(100, first)}, self.ttl_live).get("data", [])

    def games_by_name(self, names: list[str]) -> list[dict]:
        if not names:
            return []
        # httpx répète le paramètre pour chaque valeur de la liste : ?name=A&name=B
        return self._get("games", {"name": names[:100]}, self.ttl_vod).get("data", [])

    def streams(self, game_id: str | None = None, language: str | None = None, first: int = 100) -> list[dict]:
        params: dict = {"first": min(100, first)}
        if game_id:
            params["game_id"] = game_id
        if language:
            params["language"] = language
        out = []
        for s in self._get("streams", params, self.ttl_live).get("data", []):
            out.append(item(
                platform="twitch", kind="live", external_id=s["id"], url=f"https://www.twitch.tv/{s['user_login']}",
                title=s.get("title"), channel_name=s.get("user_name"), channel_id=s.get("user_id"),
                viewer_count=as_int(s.get("viewer_count")), published_at=parse_iso_date(s.get("started_at")),
                language=s.get("language"), thumbnail=_thumb(s.get("thumbnail_url")), tags=s.get("tags") or [],
                game=s.get("game_name")))
        return out

    def videos(self, game_id: str, period: str = "week", language: str | None = None, first: int = 50) -> list[dict]:
        """Rediffusions (VOD) d'un jeu, triées par vues sur la période (day, week, month, all)."""
        params: dict = {"game_id": game_id, "period": period, "sort": "views", "type": "archive",
                        "first": min(100, first)}
        if language:
            params["language"] = language
        out = []
        for v in self._get("videos", params, self.ttl_vod).get("data", []):
            out.append(item(
                platform="twitch", kind="vod", external_id=v["id"], url=v.get("url") or f"https://www.twitch.tv/videos/{v['id']}",
                title=v.get("title"), description=v.get("description"), channel_name=v.get("user_name"),
                channel_id=v.get("user_id"), views=as_int(v.get("view_count")),
                duration_s=parse_twitch_duration(v.get("duration")),
                published_at=parse_iso_date(v.get("published_at") or v.get("created_at")),
                language=v.get("language"), thumbnail=_thumb(v.get("thumbnail_url")) or None))
        return out
