"""Ingestion : expansion d'une URL (vidéo, playlist, chaîne) et téléchargement via yt-dlp."""
from __future__ import annotations

import hashlib
import json
import logging
import re
import subprocess
import sys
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


NETWORK_HINTS = (
    ("sign in to confirm", "YouTube demande une vérification anti-robot : dans Réglages → YouTube, choisis le navigateur "
                           "où tu es connecté à YouTube (cookies)."),
    ("certificate verify failed", "certificat refusé : un antivirus ou un proxy inspecte le HTTPS. Désactive l'analyse "
                                  "HTTPS de l'antivirus, ou renseigne le proxy dans config.yaml (ingest.proxy)."),
    ("timed out", "délai dépassé : connexion lente ou coupée. Réessaie ; si ça persiste, vérifie le VPN, le pare-feu "
                  "ou le proxy (ingest.proxy dans config.yaml)."),
    ("getaddrinfo failed", "nom de domaine introuvable : pas de connexion Internet, ou DNS bloqué."),
    ("connection reset", "connexion coupée par le réseau (pare-feu, antivirus ou VPN). Réessaie."),
    ("connection refused", "connexion refusée (pare-feu ou proxy)."),
    ("http error 403", "accès refusé par YouTube (403) : mets à jour Clipper ou utilise les cookies du navigateur."),
    ("http error 429", "trop de requêtes : YouTube limite temporairement ton adresse IP. Réessaie plus tard."),
)


def explain_error(exc: BaseException) -> str:
    """Message d'erreur yt-dlp/réseau traduit en conseil concret (en français)."""
    text = str(exc)
    low = text.lower()
    for needle, hint in NETWORK_HINTS:
        if needle in low:
            return f"{hint} (détail : {text.strip()[:200]})"
    return text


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

    base = {"quiet": True, "no_warnings": True, "noprogress": True, "logger": _YdlLogger(),
            # Réseau instable : délai et nouvelles tentatives (fragments compris pour les flux DASH/HLS).
            "socket_timeout": 30, "retries": 10, "fragment_retries": 10, "extractor_retries": 3,
            "file_access_retries": 5}
    icfg = icfg or {}
    if icfg.get("cookies_from_browser"):
        base["cookiesfrombrowser"] = (icfg["cookies_from_browser"],)
    if icfg.get("cookies_file"):
        base["cookiefile"] = icfg["cookies_file"]
    if icfg.get("proxy"):
        base["proxy"] = icfg["proxy"]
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


VIDEO_EXTENSIONS = (".mp4", ".mkv", ".mov", ".webm", ".avi", ".m4v", ".mts", ".ts", ".wmv", ".flv")


def local_id(path: Path) -> str:
    """Identifiant stable d'un fichier local (chemin + taille) : un même fichier n'est jamais ajouté deux fois."""
    p = Path(path).resolve()
    digest = hashlib.sha1(f"{str(p).lower()}|{p.stat().st_size}".encode()).hexdigest()[:12]
    return f"local-{digest}"


def probe_media(path: Path) -> dict:
    """Durée et présence d'audio/vidéo d'un fichier, via ffprobe."""
    proc = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type",
                           "-of", "json", str(path)], capture_output=True, text=True,
                          encoding="utf-8", errors="replace",
                          creationflags=0x08000000 if sys.platform == "win32" else 0)
    if proc.returncode != 0:
        raise RuntimeError(f"fichier illisible par ffprobe : {proc.stderr.strip()[-200:]}")
    data = json.loads(proc.stdout or "{}")
    kinds = {s.get("codec_type") for s in data.get("streams", [])}
    return {"duration": float(data.get("format", {}).get("duration") or 0),
            "has_video": "video" in kinds, "has_audio": "audio" in kinds}


def describe_local(path: Path) -> dict:
    """Infos d'un fichier local à ajouter : {id, url, title, duration}. Lève une erreur s'il est inutilisable."""
    path = Path(path)
    if not path.is_file():
        raise FileNotFoundError(f"fichier introuvable : {path}")
    info = probe_media(path)
    if not (info["has_video"] and info["has_audio"]):
        raise RuntimeError("le fichier doit contenir une piste vidéo et une piste audio")
    return {"id": local_id(path), "url": str(path.resolve()), "title": path.stem, "duration": info["duration"]}


def prepare_local(cfg: Config, youtube_id: str, path_str: str, title: str | None,
                  link_youtube_id: str | None) -> tuple[Path, dict]:
    """« Téléchargement » d'un fichier local : on l'utilise sur place et on écrit info.json."""
    path = Path(path_str)
    if not path.is_file():
        raise FileNotFoundError(f"fichier introuvable (déplacé ou supprimé ?) : {path}")
    info_path = cfg.video_dir(youtube_id) / "info.json"
    meta = {"id": youtube_id, "title": title or path.stem, "channel": None,
            "duration": probe_media(path)["duration"], "webpage_url": None,
            "link_youtube_id": link_youtube_id, "local_path": str(path)}
    tmp = info_path.with_suffix(".json.part")
    tmp.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(info_path)
    return path, meta


def download(cfg: Config, youtube_id: str, url: str, progress=None) -> tuple[Path, dict]:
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
    }
    if progress:
        def hook(d: dict) -> None:
            if d.get("status") == "downloading":
                total = d.get("total_bytes") or d.get("total_bytes_estimate")
                if total:
                    progress(100.0 * d.get("downloaded_bytes", 0) / total)
        opts["progress_hooks"] = [hook]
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
