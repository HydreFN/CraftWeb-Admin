"""Chargement de config.yaml et du .env.

La config est un simple dictionnaire imbriqué. Les valeurs par défaut sont fusionnées
avec le fichier, si bien qu'une clé absente du YAML ne fait jamais planter le programme.
"""
from __future__ import annotations

import copy
import os
from pathlib import Path

import yaml
from dotenv import load_dotenv

DEFAULTS: dict = {
    "paths": {
        "data_dir": "data",
        "db": "data/clipper.db",
        "log": "data/clipper.log",
        "prompts_dir": "prompts",
    },
    "ingest": {
        "format": "bestvideo[height<=2160]+bestaudio/best",
        "merge_output_format": "mkv",
        "min_source_duration": 600,
        "cookies_from_browser": None,
        "cookies_file": None,
        "proxy": None,
    },
    "transcription": {
        "engine": "whisperx",
        "model": "large-v3",
        "language": "fr",
        "device": "auto",
        "compute_type": "auto",
        "batch_size": 16,
        "diarize": True,
        "min_speakers": None,
        "max_speakers": None,
        "python": None,
    },
    "llm": {
        "selection": {"model": "claude-opus-5-5", "effort": "high", "max_tokens": 32000},
        "titles": {"model": "claude-opus-5-5", "effort": "medium", "max_tokens": 8000},
        "radar": {"model": "claude-opus-5-5", "effort": "medium", "max_tokens": 16000},
        "fallbacks": True,
        "pricing": {"claude-opus-5-5": {"input": 4.0, "output": 20.0}},
    },
    "selection": {
        "min_candidates": 5,
        "max_candidates": 15,
        "min_duration": 120,
        "max_duration": 300,
        "max_overlap": 0.20,
        "chunk_max_tokens": 60000,
        "chunk_minutes": 40,
        "chunk_overlap_minutes": 6,
        "sentence_max_gap": 1.5,
    },
    "bounds": {"margin": 0.3},
    "titles": {
        "description_footer": "Extrait de « {source_title} » (à {timecode}) : {source_url}",
        "description_footer_local": "Extrait de « {source_title} » (à {timecode}).",
    },
    "cut": {
        "width": 1920, "height": 1080, "crf": 18, "preset": "medium", "audio_bitrate": "192k",
        "loudness_lufs": -14, "true_peak": -1.0, "lra": 11, "audio_fade": 0.3,
        "encoder": "auto", "nvenc_preset": "p5", "nvenc_cq": 19, "hwaccel": True,
    },
    "thumbnail": {
        "n_frames": 10, "font": None, "font_size": 120, "max_lines": 2, "max_width": 0.62,
        "position": "bottom-left", "margin": 60, "uppercase": True, "color": "#FFFFFF",
        "stroke_color": "#000000", "stroke_width": 8, "box_color": "#000000", "box_opacity": 0.0,
    },
    "review": {"host": "127.0.0.1", "port": 8765},
    "radar": {
        "youtube_daily_budget": 6000, "youtube_reserve_units": 300, "max_searches_per_scan": 4,
        "twitch_top_games_viewers": 12, "keep_days": 14, "retries": 3, "backoff": 1.5,
        "cache_minutes": {"trending": 30, "search": 120, "live": 5, "rss": 30, "vod": 30},
        "auto": {"enabled": False, "interval_minutes": 60, "notify_score": 85, "notify_min_confidence": 50,
                 "params": {}},
        "profile": {"channels": {"youtube": [], "twitch": [], "kick": []}, "niches": [], "games": [],
                    "audience": {"language": "fr", "country": "FR"}},
        "custom_categories": [],
        "shorts": {"min_duration": 15, "max_duration": 90, "max_moments": 8, "subtitles": True,
                   "font": "Arial", "font_size": 80, "words_per_line": 4, "highlight": "#FFE14D"},
    },
}


def _merge(base: dict, override: dict) -> dict:
    """Fusion récursive : les valeurs de `override` gagnent."""
    out = copy.deepcopy(base)
    for key, value in (override or {}).items():
        if isinstance(value, dict) and isinstance(out.get(key), dict):
            out[key] = _merge(out[key], value)
        else:
            out[key] = value
    return out


LOCAL_NAME = "config.local.yaml"  # réglages faits depuis l'interface, prioritaires sur config.yaml


class Config(dict):
    """Dictionnaire de config + dossier racine pour résoudre les chemins relatifs."""

    root: Path
    source: Path

    def path(self, key: str) -> Path:
        """Chemin absolu d'une entrée de la section `paths`."""
        p = Path(self["paths"][key])
        return p if p.is_absolute() else self.root / p

    @property
    def data_dir(self) -> Path:
        return self.path("data_dir")

    def video_dir(self, youtube_id: str) -> Path:
        d = self.data_dir / "videos" / youtube_id
        d.mkdir(parents=True, exist_ok=True)
        return d


def save_local(cfg_path: Path, changes: dict) -> None:
    """Fusionne `changes` dans config.local.yaml (à côté de config.yaml), écriture atomique."""
    local = Path(cfg_path).with_name(LOCAL_NAME)
    current = yaml.safe_load(local.read_text(encoding="utf-8")) or {} if local.exists() else {}
    data = _merge(current, changes)
    tmp = local.with_suffix(".yaml.part")
    tmp.write_text("# Réglages enregistrés par l'interface de Clipper (prioritaires sur config.yaml).\n"
                   + yaml.safe_dump(data, allow_unicode=True, sort_keys=True), encoding="utf-8")
    tmp.replace(local)


def load_config(path: str | os.PathLike | None = None) -> Config:
    """Lit config.yaml (ou $CLIPPER_CONFIG) et le .env voisin."""
    cfg_path = Path(path or os.environ.get("CLIPPER_CONFIG", "config.yaml")).resolve()
    merged = DEFAULTS
    for f in (cfg_path, cfg_path.with_name(LOCAL_NAME)):
        if f.exists():
            merged = _merge(merged, yaml.safe_load(f.read_text(encoding="utf-8")) or {})
    cfg = Config(merged)
    cfg.root = cfg_path.parent
    cfg.source = cfg_path
    load_dotenv(cfg.root / ".env")
    cfg.data_dir.mkdir(parents=True, exist_ok=True)
    return cfg
