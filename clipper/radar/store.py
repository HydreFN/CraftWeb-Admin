"""Tables du Trend Radar (dans la même base SQLite que le Clipper)."""
from __future__ import annotations

import json
import sqlite3
import time

SCHEMA = """
CREATE TABLE IF NOT EXISTS radar_items (
    id            INTEGER PRIMARY KEY,
    key           TEXT NOT NULL UNIQUE,      -- plateforme:identifiant
    platform      TEXT NOT NULL,             -- youtube | twitch | kick
    kind          TEXT NOT NULL,             -- video | short | vod | live
    external_id   TEXT NOT NULL,
    url           TEXT NOT NULL,
    title         TEXT,
    description   TEXT,
    channel_name  TEXT,
    channel_id    TEXT,
    channel_size  INTEGER,                   -- abonnés (YouTube) ; NULL si indisponible
    views         INTEGER,
    likes         INTEGER,
    comments      INTEGER,
    viewer_count  INTEGER,                   -- spectateurs en direct
    duration_s    REAL,
    published_at  REAL,                      -- horodatage Unix
    language      TEXT,
    region        TEXT,
    thumbnail     TEXT,
    tags          TEXT,                      -- JSON
    categories    TEXT,                      -- JSON : catégories Clipper qui l'ont trouvée
    game          TEXT,
    license       TEXT,                      -- creativeCommon | youtube | NULL
    rights        TEXT NOT NULL DEFAULT 'unknown',  -- own | cc | confirmed | unknown
    rights_confirmed_at REAL,
    score         REAL,
    confidence    REAL,
    breakdown     TEXT,                      -- JSON : détail des composantes
    reason        TEXT,
    analysis      TEXT,                      -- JSON : analyse IA (métadonnées)
    analyzed_at   REAL,
    video_id      INTEGER,                   -- vidéo Clipper si importée
    notified      INTEGER NOT NULL DEFAULT 0,
    dismissed     INTEGER NOT NULL DEFAULT 0,
    first_seen    REAL NOT NULL,
    last_seen     REAL NOT NULL
);
CREATE INDEX IF NOT EXISTS radar_items_score ON radar_items(score DESC);

CREATE TABLE IF NOT EXISTS radar_snapshots (
    item_id      INTEGER NOT NULL REFERENCES radar_items(id) ON DELETE CASCADE,
    ts           REAL NOT NULL,
    views        INTEGER,
    viewer_count INTEGER,
    likes        INTEGER,
    comments     INTEGER,
    channel_size INTEGER
);
CREATE INDEX IF NOT EXISTS radar_snapshots_item ON radar_snapshots(item_id, ts);

CREATE TABLE IF NOT EXISTS radar_trends (
    id       INTEGER PRIMARY KEY,
    scan_id  INTEGER,
    source   TEXT NOT NULL,     -- google_trends | twitch | kick | youtube_tags | hashtags
    term     TEXT NOT NULL,
    weight   REAL NOT NULL,     -- force relative 0..1 au sein de la source
    value    REAL,              -- valeur brute (trafic, spectateurs, occurrences)
    label    TEXT,              -- valeur affichée telle que fournie (« 2000+ »)
    region   TEXT,
    url      TEXT,
    ts       REAL NOT NULL
);
CREATE INDEX IF NOT EXISTS radar_trends_ts ON radar_trends(ts);

CREATE TABLE IF NOT EXISTS radar_scans (
    id        INTEGER PRIMARY KEY,
    ts        REAL NOT NULL,
    params    TEXT NOT NULL,     -- JSON
    n_items   INTEGER,
    sources   TEXT,              -- JSON : état de chaque source
    auto      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS radar_favorites (
    item_id  INTEGER PRIMARY KEY REFERENCES radar_items(id) ON DELETE CASCADE,
    added_at REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS radar_feedback (
    term       TEXT PRIMARY KEY,
    weight     REAL NOT NULL,
    updated_at REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS radar_cache (
    key     TEXT PRIMARY KEY,
    expires REAL NOT NULL,
    body    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS radar_quota (
    provider TEXT NOT NULL,
    day      TEXT NOT NULL,
    units    INTEGER NOT NULL,
    PRIMARY KEY (provider, day)
);

CREATE TABLE IF NOT EXISTS radar_moments (
    id           INTEGER PRIMARY KEY,
    item_id      INTEGER,
    video_id     INTEGER NOT NULL,
    start        REAL NOT NULL,
    end          REAL NOT NULL,
    start_index  INTEGER,
    end_index    INTEGER,
    type         TEXT,
    score        INTEGER,
    hook         TEXT,
    title        TEXT,
    description  TEXT,
    hashtags     TEXT,          -- JSON
    retention    INTEGER,       -- estimation 0..100
    explanation  TEXT,
    platform     TEXT,
    export_path  TEXT,
    created_at   REAL NOT NULL,
    UNIQUE (video_id, start_index, end_index)
);
"""


def ensure_schema(conn: sqlite3.Connection) -> None:
    conn.executescript(SCHEMA)
    conn.commit()


def loads(value, default=None):
    if value in (None, ""):
        return default
    try:
        return json.loads(value)
    except (TypeError, ValueError):
        return default


def now() -> float:
    return time.time()
