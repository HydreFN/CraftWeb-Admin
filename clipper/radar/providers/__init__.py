"""Fournisseurs de données du Trend Radar (API officielles et flux publics)."""
from __future__ import annotations

import re
from datetime import datetime, timezone


def parse_iso_date(value: str | None) -> float | None:
    """'2026-11-28T10:00:00Z' -> horodatage Unix (None si absent ou illisible)."""
    if not value:
        return None
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00")).astimezone(timezone.utc).timestamp()
    except ValueError:
        return None


_ISO_DUR = re.compile(r"P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$")


def parse_iso_duration(value: str | None) -> float | None:
    """Durée ISO 8601 de YouTube : 'PT1H2M3S' -> 3723."""
    if not value:
        return None
    m = _ISO_DUR.match(value)
    if not m:
        return None
    d, h, mi, s = (float(x) if x else 0.0 for x in m.groups())
    return d * 86400 + h * 3600 + mi * 60 + s


_TW_DUR = re.compile(r"(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$")


def parse_twitch_duration(value: str | None) -> float | None:
    """Durée Twitch : '3h2m1s' -> 10921."""
    if not value:
        return None
    m = _TW_DUR.match(value)
    if not m or not any(m.groups()):
        return None
    h, mi, s = (int(x) if x else 0 for x in m.groups())
    return h * 3600 + mi * 60 + s


def as_int(value) -> int | None:
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def item(**fields) -> dict:
    """Élément normalisé : toutes les clés existent, None = donnée indisponible."""
    base = dict(platform=None, kind="video", external_id=None, url=None, title=None, description=None,
                channel_name=None, channel_id=None, channel_size=None, views=None, likes=None, comments=None,
                viewer_count=None, duration_s=None, published_at=None, language=None, region=None,
                thumbnail=None, tags=[], game=None, license=None)
    base.update(fields)
    return base
