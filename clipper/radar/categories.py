"""Catégories du Trend Radar : intégrées + créées par l'utilisateur (config.yaml → radar.custom_categories).

Pour chaque catégorie :
  keywords        recherches YouTube (search.list, 100 unités chacune) et correspondance de titres
  youtube_category identifiant de catégorie YouTube pour le classement « Tendances » (1 unité)
  games           noms de jeux / catégories Twitch et Kick
"""
from __future__ import annotations

import re
import unicodedata

BUILTIN = [
    {"id": "all", "name": "Toutes catégories", "keywords": [], "youtube_category": None, "games": [], "gaming": False},
    {"id": "gaming", "name": "Gaming", "keywords": ["gameplay", "gaming"], "youtube_category": "20",
     "games": [], "gaming": True, "top_games": True},
    {"id": "fortnite", "name": "Fortnite", "keywords": ["Fortnite"], "youtube_category": "20",
     "games": ["Fortnite"], "gaming": True},
    {"id": "gta6", "name": "GTA VI", "keywords": ["GTA 6", "GTA VI"], "youtube_category": "20",
     "games": ["Grand Theft Auto VI", "Grand Theft Auto V"], "gaming": True},
    {"id": "roblox", "name": "Roblox", "keywords": ["Roblox"], "youtube_category": "20",
     "games": ["Roblox"], "gaming": True},
    {"id": "minecraft", "name": "Minecraft", "keywords": ["Minecraft"], "youtube_category": "20",
     "games": ["Minecraft"], "gaming": True},
    {"id": "auto", "name": "Automobile", "keywords": ["voiture", "essai auto", "supercar"], "youtube_category": "2",
     "games": [], "gaming": False},
    {"id": "streaming", "name": "Streaming", "keywords": ["best of stream", "live stream"], "youtube_category": None,
     "games": ["Just Chatting"], "gaming": False},
    {"id": "humour", "name": "Humour", "keywords": ["humour", "sketch"], "youtube_category": "23",
     "games": [], "gaming": False},
    {"id": "podcasts", "name": "Podcasts", "keywords": ["podcast"], "youtube_category": None,
     "games": ["Podcasts"], "gaming": False, "long_only": True},
    {"id": "business", "name": "Business", "keywords": ["business", "entrepreneur"], "youtube_category": None,
     "games": [], "gaming": False},
    {"id": "ia", "name": "Intelligence artificielle", "keywords": ["intelligence artificielle", "IA"],
     "youtube_category": "28", "games": ["Science & Technology"], "gaming": False},
    {"id": "actu", "name": "Actualités", "keywords": ["actualité"], "youtube_category": "25",
     "games": [], "gaming": False},
]


def slug(text: str) -> str:
    t = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-") or "cat"


def all_categories(cfg) -> list[dict]:
    out = [dict(c, custom=False) for c in BUILTIN]
    for c in cfg.get("radar", {}).get("custom_categories") or []:
        if not c.get("name"):
            continue
        out.append({"id": "custom-" + slug(c["name"]), "name": c["name"], "keywords": c.get("keywords") or [c["name"]],
                    "youtube_category": c.get("youtube_category"), "games": c.get("games") or [],
                    "gaming": bool(c.get("games")), "custom": True})
    return out


def get(cfg, cat_id: str) -> dict | None:
    return next((c for c in all_categories(cfg) if c["id"] == cat_id), None)
