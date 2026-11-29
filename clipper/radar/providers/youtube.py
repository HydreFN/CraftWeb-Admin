"""YouTube Data API v3 (clé API gratuite, quota de 10 000 unités par jour et par projet).

Coûts documentés par Google : videos.list = 1, channels.list = 1, search.list = 100.
Les tendances utilisent videos.list?chart=mostPopular (1 unité pour 50 vidéos).
"""
from __future__ import annotations

from ..http import Http, MissingCredentials, Quota
from . import as_int, item, parse_iso_date, parse_iso_duration

API = "https://www.googleapis.com/youtube/v3"
SHORT_MAX = 180  # depuis 2024, un Short dure jusqu'à 3 minutes


def to_item(v: dict, region: str | None = None) -> dict:
    sn, st, cd = v.get("snippet", {}), v.get("statistics", {}), v.get("contentDetails", {})
    duration = parse_iso_duration(cd.get("duration"))
    live = sn.get("liveBroadcastContent") == "live"
    kind = "live" if live else ("short" if duration is not None and 0 < duration <= SHORT_MAX else "video")
    thumbs = sn.get("thumbnails", {})
    thumb = (thumbs.get("maxres") or thumbs.get("high") or thumbs.get("medium") or thumbs.get("default") or {}).get("url")
    return item(
        platform="youtube", kind=kind, external_id=v["id"], url=f"https://www.youtube.com/watch?v={v['id']}",
        title=sn.get("title"), description=sn.get("description"), channel_name=sn.get("channelTitle"),
        channel_id=sn.get("channelId"), views=as_int(st.get("viewCount")), likes=as_int(st.get("likeCount")),
        comments=as_int(st.get("commentCount")), viewer_count=as_int(v.get("liveStreamingDetails", {}).get("concurrentViewers")),
        duration_s=duration, published_at=parse_iso_date(sn.get("publishedAt")),
        language=(sn.get("defaultAudioLanguage") or sn.get("defaultLanguage") or "").split("-")[0] or None,
        region=region, thumbnail=thumb, tags=sn.get("tags") or [], license=v.get("status", {}).get("license"),
        category_id=sn.get("categoryId"),
    )


class YouTube:
    name = "YouTube"

    def __init__(self, http: Http, api_key: str | None, quota: Quota, ttl_trending: float = 1800,
                 ttl_search: float = 7200):
        if not api_key:
            raise MissingCredentials("YouTube : clé API absente (Réglages → Clés API)")
        self.http, self.key, self.quota = http, api_key, quota
        self.ttl_trending, self.ttl_search = ttl_trending, ttl_search

    def _get(self, endpoint: str, params: dict, cost: int, ttl: float):
        return self.http.get(f"{API}/{endpoint}", params={**params, "key": self.key}, ttl=ttl,
                             cache_salt="yt", quota=self.quota, cost=cost, source="YouTube")

    def trending(self, region: str, category_id: str | None = None, max_results: int = 50) -> list[dict]:
        """Vidéos populaires du moment (classement officiel « Tendances » de YouTube)."""
        params = {"part": "snippet,statistics,contentDetails,status,liveStreamingDetails", "chart": "mostPopular",
                  "regionCode": region, "maxResults": min(50, max_results)}
        if category_id:
            params["videoCategoryId"] = category_id
        data = self._get("videos", params, 1, self.ttl_trending)
        return [to_item(v, region) for v in data.get("items", [])]

    def search(self, query: str, region: str | None, language: str | None, published_after: str | None,
               duration: str = "any", category_id: str | None = None, max_results: int = 50,
               order: str = "viewCount") -> list[dict]:
        """Recherche (100 unités) puis détails et statistiques (1 unité par lot de 50)."""
        params = {"part": "id", "type": "video", "q": query, "order": order, "maxResults": min(50, max_results),
                  "videoDuration": duration}
        if region:
            params["regionCode"] = region
        if language:
            params["relevanceLanguage"] = language
        if published_after:
            params["publishedAfter"] = published_after
        if category_id:
            params["videoCategoryId"] = category_id
        data = self._get("search", params, 100, self.ttl_search)
        ids = [it["id"]["videoId"] for it in data.get("items", []) if it.get("id", {}).get("videoId")]
        return self.videos(ids, region)

    def videos(self, ids: list[str], region: str | None = None) -> list[dict]:
        out = []
        for i in range(0, len(ids), 50):
            chunk = ids[i:i + 50]
            data = self._get("videos", {"part": "snippet,statistics,contentDetails,status,liveStreamingDetails",
                                        "id": ",".join(chunk)}, 1, self.ttl_trending)
            out += [to_item(v, region) for v in data.get("items", [])]
        return out

    def channel_sizes(self, channel_ids: list[str]) -> dict[str, int | None]:
        """Abonnés par chaîne ; None si la chaîne masque son nombre d'abonnés."""
        sizes: dict[str, int | None] = {}
        uniq = sorted({c for c in channel_ids if c})
        for i in range(0, len(uniq), 50):
            data = self._get("channels", {"part": "statistics", "id": ",".join(uniq[i:i + 50])}, 1, self.ttl_search)
            for c in data.get("items", []):
                st = c.get("statistics", {})
                sizes[c["id"]] = None if st.get("hiddenSubscriberCount") else as_int(st.get("subscriberCount"))
        return sizes

    def resolve_channel(self, handle_or_id: str) -> str | None:
        """'@machaine' ou 'UC…' -> identifiant de chaîne (1 unité)."""
        h = handle_or_id.strip()
        if h.startswith("UC") and len(h) == 24:
            return h
        params = {"part": "id", "forHandle": h if h.startswith("@") else "@" + h}
        data = self._get("channels", params, 1, 86400)
        items = data.get("items", [])
        return items[0]["id"] if items else None
