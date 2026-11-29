"""Fausses réponses HTTP, conformes à la forme documentée des API (YouTube Data v3, Twitch Helix,
Kick Public API v2, RSS Google Trends). Utilisées uniquement par les tests."""
import json
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import httpx

GT_RSS = (Path(__file__).parent / "fixtures" / "google_trends_fr.xml")


def iso(hours_ago: float) -> str:
    return (datetime.now(timezone.utc) - timedelta(hours=hours_ago)).strftime("%Y-%m-%dT%H:%M:%SZ")


def yt_video(vid, title, views, likes, comments, hours_ago, channel="UCaaaaaaaaaaaaaaaaaaaaaa", dur="PT1H5M",
             tags=None, license="youtube", cat="20"):
    return {"id": vid, "snippet": {"title": title, "description": f"{title} #fortnite", "channelId": channel,
                                   "channelTitle": "Chaîne " + channel[-3:], "publishedAt": iso(hours_ago),
                                   "tags": tags or [], "categoryId": cat, "defaultAudioLanguage": "fr",
                                   "liveBroadcastContent": "none",
                                   "thumbnails": {"high": {"url": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg"}}},
            "statistics": {"viewCount": str(views), "likeCount": str(likes), "commentCount": str(comments)},
            "contentDetails": {"duration": dur}, "status": {"license": license}}


YT_VIDEOS = [
    yt_video("aaaaaaaaaa1", "Fortnite : la nouvelle saison est folle", 250000, 15000, 2000, 10, tags=["fortnite", "saison"]),
    yt_video("aaaaaaaaaa2", "Podcast business : lancer sa boîte", 40000, 2500, 300, 30,
             channel="UCbbbbbbbbbbbbbbbbbbbbbb", dur="PT2H10M", license="creativeCommon", cat="22"),
    yt_video("aaaaaaaaaa3", "Short Minecraft drôle", 900000, 80000, 1200, 5, channel="UCcccccccccccccccccccccc",
             dur="PT45S", tags=["minecraft"]),
]


class Fake:
    """Routeur de fausses réponses ; compte les appels par point d'entrée."""

    def __init__(self, fail: dict | None = None):
        self.calls: dict[str, int] = {}
        self.fail = fail or {}

    def __call__(self, request: httpx.Request) -> httpx.Response:
        url = request.url
        key = f"{url.host}{url.path}"
        self.calls[key] = self.calls.get(key, 0) + 1
        if key in self.fail:
            return httpx.Response(self.fail[key], json={"error": {"message": "simulé"}})
        q = dict(url.params)
        if url.host == "trends.google.com":
            return httpx.Response(200, text=GT_RSS.read_text(encoding="utf-8"))
        if url.host == "www.googleapis.com":
            ep = url.path.rsplit("/", 1)[-1]
            if ep == "videos":
                if q.get("chart") == "mostPopular":
                    return httpx.Response(200, json={"items": YT_VIDEOS})
                ids = q.get("id", "").split(",")
                return httpx.Response(200, json={"items": [v for v in YT_VIDEOS if v["id"] in ids]})
            if ep == "search":
                return httpx.Response(200, json={"items": [{"id": {"videoId": v["id"]}} for v in YT_VIDEOS[:2]]})
            if ep == "channels":
                ids = q.get("id", "").split(",")
                stats = {"UCaaaaaaaaaaaaaaaaaaaaaa": {"subscriberCount": "120000"},
                         "UCbbbbbbbbbbbbbbbbbbbbbb": {"subscriberCount": "8000"},
                         "UCcccccccccccccccccccccc": {"hiddenSubscriberCount": True}}
                return httpx.Response(200, json={"items": [{"id": i, "statistics": stats[i]} for i in ids if i in stats]})
        if url.host == "id.twitch.tv":
            return httpx.Response(200, json={"access_token": "tok", "expires_in": 5000000, "token_type": "bearer"})
        if url.host == "api.twitch.tv":
            ep = url.path.split("/helix/")[-1]
            if ep == "games/top":
                return httpx.Response(200, json={"data": [{"id": "33214", "name": "Fortnite", "box_art_url": ""},
                                                          {"id": "27471", "name": "Minecraft", "box_art_url": ""}]})
            if ep == "games":
                return httpx.Response(200, json={"data": [{"id": "33214", "name": "Fortnite"}]})
            if ep == "streams":
                gid = q.get("game_id", "33214")
                n = 3 if gid == "33214" else 1
                return httpx.Response(200, json={"data": [
                    {"id": f"s{gid}{i}", "user_id": f"u{i}", "user_login": f"streamer{i}", "user_name": f"Streamer{i}",
                     "game_id": gid, "game_name": "Fortnite" if gid == "33214" else "Minecraft", "type": "live",
                     "title": f"Live {i}", "viewer_count": 5000 // (i + 1), "started_at": iso(2), "language": "fr",
                     "thumbnail_url": "https://x/{width}x{height}.jpg", "tags": ["Français"]} for i in range(n)]})
            if ep == "videos":
                return httpx.Response(200, json={"data": [
                    {"id": "2200000001", "user_id": "u9", "user_login": "bigstreamer", "user_name": "BigStreamer",
                     "title": "Énorme top 1 Fortnite", "description": "", "created_at": iso(20), "published_at": iso(20),
                     "url": "https://www.twitch.tv/videos/2200000001", "thumbnail_url": "https://x/%{width}x%{height}.jpg",
                     "view_count": 48000, "language": "fr", "type": "archive", "duration": "3h12m5s"}]})
        if url.host == "id.kick.com":
            return httpx.Response(200, json={"access_token": "ktok", "token_type": "Bearer", "expires_in": 3600})
        if url.host == "api.kick.com":
            return httpx.Response(200, json={"data": [
                {"broadcaster_user": {"id": 1, "username": "kicker", "profile_picture": ""},
                 "category": {"id": 5, "name": "Grand Theft Auto V", "thumbnail": ""}, "channel": {"slug": "kicker"},
                 "has_mature_content": False, "id": "uuid-1", "language_code": "fr", "started_at": iso(1),
                 "tags": [], "thumbnail": "https://k/thumb.jpg", "title": "GTA RP", "viewer_count": 12000}],
                "message": "OK", "pagination": {"next_cursor": ""}})
        return httpx.Response(404, json={"message": f"route inconnue {key}"})


KEYS = {"YOUTUBE_API_KEY": "yt", "TWITCH_CLIENT_ID": "id", "TWITCH_CLIENT_SECRET": "s",
        "KICK_CLIENT_ID": "kid", "KICK_CLIENT_SECRET": "ks"}
