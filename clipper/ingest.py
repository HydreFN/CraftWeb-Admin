"""Ingestion : expansion d'une URL (vidéo, playlist, chaîne) et téléchargement via yt-dlp."""
from __future__ import annotations

import json
import logging
import re
from pathlib import Path

from .config import Config

log = logging.getLogger("clipper.ingest")

# Champs conservés des métadonnées yt-dlp (le reste est volumineux et inutile).
KEPT_FIELDS = ("id", "title", "channel", "channel_id", "channel_url", "duration", "upload_date",
               "description", "webpage_url", "chapters", "tags", "categories", "language")

_YT_ID = re.compile(r"(?:v=|youtu\.be/|/shorts/|/live/|/embed/)([A-Za-z0-9_-]{11})")
_CHANNEL = re.compile(r"youtube\.com/(?:@[^/?#]+|channel/[^/?#]+|c/[^/?#]+|user/[^/?#]+)/?$")


def video_url(youtube_id: str) -> str:
    return f"https://www.youtube.com/watch?v={youtube_id}"


def normalize_url(url: str) -> str:
    """Une URL de chaîne nue pointe vers l'onglet « Vidéos » (pas les Shorts ni les lives)."""
    url = url.strip()
    if _CHANNEL.search(url.split("?")[0]):
        return url.rstrip("/") + "/videos"
    return url


def extract_youtube_id(url: str) -> str | None:
    m = _YT_ID.search(url)
    return m.group(1) if m else None


class _YdlLogger:
    """Relaie yt-dlp dans notre journal ; ses erreurs remontent via l'exception, pas en double."""

    def debug(self, msg: str) -> None:
        pass

    info = debug

    def warning(self, msg: str) -> None:
        log.warning("yt-dlp : %s", msg)

    def error(self, msg: str) -> None:
        log.debug("yt-dlp : %s", msg)


def _ydl(opts: dict, icfg: dict | None = None):
    import yt_dlp  # import tardif : accélère le démarrage de la CLI

    base = {"quiet": True, "no_warnings": True, "noprogress": True, "logger": _YdlLogger()}
    icfg = icfg or {}
    if icfg.get("cookies_from_browser"):
        base["cookiesfrombrowser"] = (icfg["cookies_from_browser"],)
    if icfg.get("cookies_file"):
        base["cookiefile"] = icfg["cookies_file"]
    return yt_dlp.YoutubeDL({**base, **opts})


def _flatten(info: dict, ydl) -> list[dict]:
    """Aplatit récursivement playlists et onglets de chaîne en une liste de vidéos."""
    if info.get("_type") in ("playlist", "multi_video"):
        out: list[dict] = []
        for entry in info.get("entries") or []:
            if not entry:
                continue
            if entry.get("_type") == "url" and entry.get("ie_key") == "YoutubeTab":
                out += _flatten(ydl.extract_info(entry["url"], download=False), ydl)
            elif entry.get("_type") in ("playlist", "multi_video"):
                out += _flatten(entry, ydl)
            else:
                out.append(entry)
        return out
    return [info]


def expand_url(url: str, icfg: dict | None = None) -> list[dict]:
    """Renvoie [{id, url, title, duration}] pour une vidéo, une playlist ou une chaîne."""
    url = normalize_url(url)
    with _ydl({"extract_flat": "in_playlist", "skip_download": True}, icfg) as ydl:
        info = ydl.extract_info(url, download=False)
        entries = _flatten(info, ydl)
    videos = []
    for e in entries:
        vid = e.get("id")
        if not vid or len(vid) != 11:
            continue
        videos.append({"id": vid, "url": video_url(vid), "title": e.get("title"),
                       "duration": e.get("duration")})
    return videos


def download(cfg: Config, youtube_id: str, url: str) -> tuple[Path, dict]:
    """Télécharge en meilleure qualité dans data/videos/<id>/. Ne retélécharge jamais.

    Renvoie (chemin du fichier source, métadonnées réduites).
    """
    vdir = cfg.video_dir(youtube_id)
    info_path = vdir / "info.json"
    existing = sorted(p for p in vdir.glob("source.*") if p.suffix not in (".part", ".ytdl"))
    if existing and info_path.exists():
        log.info("%s : fichier source déjà présent, téléchargement ignoré", youtube_id)
        return existing[0], json.loads(info_path.read_text(encoding="utf-8"))

    icfg = cfg["ingest"]
    opts = {
        "format": icfg["format"],
        "merge_output_format": icfg["merge_output_format"],
        "outtmpl": str(vdir / "source.%(ext)s"),
        "continuedl": True,  # reprend un téléchargement interrompu
        "retries": 5,
    }
    log.info("%s : téléchargement en meilleure qualité…", youtube_id)
    with _ydl(opts, icfg) as ydl:
        info = ydl.extract_info(url, download=True)
        reqs = info.get("requested_downloads") or []
        path = Path(reqs[0]["filepath"]) if reqs else Path(ydl.prepare_filename(info))
    meta = {k: info.get(k) for k in KEPT_FIELDS}
    tmp = info_path.with_suffix(".json.part")
    tmp.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(info_path)
    log.info("%s : téléchargé (%s)", youtube_id, path.name)
    return path, meta
