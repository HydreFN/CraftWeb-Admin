"""État SQLite : vidéos, transcriptions, clips candidats, coûts.

Pas d'ORM : des requêtes SQL simples. Le schéma est créé au premier accès et
complété par `_ensure_columns` quand une phase ajoute des colonnes.
"""
from __future__ import annotations

import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Iterator

# Étapes d'une vidéo, dans l'ordre. Une vidéo avance d'une étape à la fois.
# « ready » = clips découpés, titrés et illustrés : prêts pour la revue.
STAGES = ["added", "downloaded", "transcribed", "selected", "bounded", "titled", "cut", "ready"]

# Statuts d'un clip.
#   candidate       proposé par Claude, en attente de revue
#   rejected_bounds écarté automatiquement (durée hors limites), motif dans status_reason
#   approved        validé en revue
#   rejected        rejeté en revue
CLIP_STATUSES = ("candidate", "rejected_bounds", "approved", "rejected")

# Colonnes ajoutées avec l'application Windows (import de fichiers locaux).
VIDEO_COLUMNS_V3 = {
    "kind": "TEXT NOT NULL DEFAULT 'youtube'",  # youtube | local | remote (Twitch, Kick…)
    "link_youtube_id": "TEXT",                  # vidéo YouTube d'origine (liens des descriptions)
}

# Colonnes ajoutées avec le Trend Radar.
VIDEO_COLUMNS_V4 = {
    "attribution": "TEXT",       # mention obligatoire (licence Creative Commons) ajoutée aux descriptions
    "radar_item_id": "INTEGER",  # vidéo importée depuis le Trend Radar
}

# Colonnes ajoutées en phase 2 (ajoutées à chaud aux bases de la phase 1).
CLIP_COLUMNS_V2 = {
    "orig_start": "REAL",          # bornes proposées par Claude, avant recalage
    "orig_end": "REAL",
    "titles": "TEXT",              # JSON : 3 propositions
    "chosen_title": "TEXT",
    "description": "TEXT",
    "tags": "TEXT",                # JSON : 10 tags
    "thumb_text": "TEXT",
    "video_path": "TEXT",
    "thumb_path": "TEXT",
    "frames": "TEXT",              # JSON : chemins des 10 images candidates
    "frame_index": "INTEGER",      # image retenue pour la miniature
}

SCHEMA = """
CREATE TABLE IF NOT EXISTS videos (
    id            INTEGER PRIMARY KEY,
    youtube_id    TEXT NOT NULL UNIQUE,
    url           TEXT NOT NULL,
    title         TEXT,
    channel       TEXT,
    duration      REAL,
    upload_date   TEXT,
    source_path   TEXT,
    info_path     TEXT,
    stage         TEXT NOT NULL DEFAULT 'added',
    error         TEXT,
    attempts      INTEGER NOT NULL DEFAULT 0,
    added_at      TEXT NOT NULL,
    updated_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS transcripts (
    video_id   INTEGER PRIMARY KEY REFERENCES videos(id),
    path       TEXT NOT NULL,
    engine     TEXT NOT NULL,
    language   TEXT,
    n_words    INTEGER,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS clips (
    id            INTEGER PRIMARY KEY,
    video_id      INTEGER NOT NULL REFERENCES videos(id),
    start         REAL NOT NULL,
    end           REAL NOT NULL,
    start_index   INTEGER,
    end_index     INTEGER,
    topic         TEXT,
    score         INTEGER,
    reason        TEXT,
    status        TEXT NOT NULL DEFAULT 'candidate',
    status_reason TEXT,
    created_at    TEXT NOT NULL,
    updated_at    TEXT NOT NULL,
    UNIQUE (video_id, start_index, end_index)
);

CREATE TABLE IF NOT EXISTS costs (
    id                 INTEGER PRIMARY KEY,
    video_id           INTEGER REFERENCES videos(id),
    step               TEXT NOT NULL,
    model              TEXT,
    input_tokens       INTEGER DEFAULT 0,
    output_tokens      INTEGER DEFAULT 0,
    cache_read_tokens  INTEGER DEFAULT 0,
    cache_write_tokens INTEGER DEFAULT 0,
    usd                REAL NOT NULL DEFAULT 0,
    created_at         TEXT NOT NULL
);
"""


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def stage_index(stage: str) -> int:
    return STAGES.index(stage) if stage in STAGES else -1


class DB:
    def __init__(self, path: Path | str):
        self.path = str(path)
        if self.path != ":memory:":
            Path(self.path).parent.mkdir(parents=True, exist_ok=True)
        self.conn = sqlite3.connect(self.path)
        self.conn.row_factory = sqlite3.Row
        self.conn.execute("PRAGMA foreign_keys = ON")
        self.conn.execute("PRAGMA journal_mode = WAL")
        self.conn.executescript(SCHEMA)
        self.conn.commit()
        self._ensure_columns("clips", CLIP_COLUMNS_V2)
        self._ensure_columns("videos", VIDEO_COLUMNS_V3)
        self._ensure_columns("videos", VIDEO_COLUMNS_V4)
        from .radar.store import ensure_schema  # tables du Trend Radar

        ensure_schema(self.conn)
        # Bases antérieures : le lien source d'une vidéo YouTube est son propre identifiant.
        self.conn.execute("UPDATE videos SET link_youtube_id = youtube_id"
                          " WHERE kind = 'youtube' AND link_youtube_id IS NULL")
        self.conn.commit()

    @contextmanager
    def tx(self) -> Iterator[sqlite3.Connection]:
        """Transaction : tout ou rien (reprise propre après crash)."""
        try:
            yield self.conn
            self.conn.commit()
        except BaseException:
            self.conn.rollback()
            raise

    def _ensure_columns(self, table: str, columns: dict[str, str]) -> None:
        existing = {r["name"] for r in self.conn.execute(f"PRAGMA table_info({table})")}
        for name, decl in columns.items():
            if name not in existing:
                self.conn.execute(f"ALTER TABLE {table} ADD COLUMN {name} {decl}")
        self.conn.commit()

    # ── Vidéos ──────────────────────────────────────────────

    def add_video(self, youtube_id: str, url: str, title: str | None = None,
                  duration: float | None = None, kind: str = "youtube",
                  link_youtube_id: str | None = None) -> bool:
        """Ajoute une vidéo. Renvoie False si elle est déjà connue (doublon ignoré).

        Pour un fichier local, `youtube_id` est un identifiant interne « local-… » et
        `link_youtube_id` l'éventuelle vidéo YouTube d'origine.
        """
        ts = now_iso()
        if kind == "youtube":
            link_youtube_id = youtube_id
        with self.tx() as c:
            cur = c.execute(
                "INSERT OR IGNORE INTO videos (youtube_id, url, title, duration, kind, link_youtube_id,"
                " added_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                (youtube_id, url, title, duration, kind, link_youtube_id, ts, ts),
            )
        return cur.rowcount == 1

    def delete_video(self, video_id: int) -> None:
        """Retire une vidéo et tout ce qui s'y rattache de la base (les fichiers restent sur disque)."""
        with self.tx() as c:
            for table in ("clips", "costs", "transcripts"):
                c.execute(f"DELETE FROM {table} WHERE video_id = ?", (video_id,))
            c.execute("DELETE FROM videos WHERE id = ?", (video_id,))

    def get_video(self, video_id: int) -> sqlite3.Row | None:
        return self.conn.execute("SELECT * FROM videos WHERE id = ?", (video_id,)).fetchone()

    def get_video_by_yt(self, youtube_id: str) -> sqlite3.Row | None:
        return self.conn.execute("SELECT * FROM videos WHERE youtube_id = ?", (youtube_id,)).fetchone()

    def list_videos(self) -> list[sqlite3.Row]:
        return self.conn.execute("SELECT * FROM videos ORDER BY id").fetchall()

    def update_video(self, video_id: int, **fields) -> None:
        fields["updated_at"] = now_iso()
        cols = ", ".join(f"{k} = ?" for k in fields)
        with self.tx() as c:
            c.execute(f"UPDATE videos SET {cols} WHERE id = ?", (*fields.values(), video_id))

    def set_stage(self, video_id: int, stage: str) -> None:
        """Avance l'étape (jamais de retour en arrière) et efface l'erreur."""
        row = self.get_video(video_id)
        if row and stage_index(stage) > stage_index(row["stage"]):
            self.update_video(video_id, stage=stage, error=None)
        else:
            self.update_video(video_id, error=None)

    def set_error(self, video_id: int, message: str) -> None:
        with self.tx() as c:
            c.execute(
                "UPDATE videos SET error = ?, attempts = attempts + 1, updated_at = ? WHERE id = ?",
                (message[:2000], now_iso(), video_id),
            )

    # ── Transcriptions ──────────────────────────────────────

    def get_transcript(self, video_id: int) -> sqlite3.Row | None:
        return self.conn.execute("SELECT * FROM transcripts WHERE video_id = ?", (video_id,)).fetchone()

    def save_transcript(self, video_id: int, path: str, engine: str, language: str | None, n_words: int) -> None:
        with self.tx() as c:
            c.execute(
                "INSERT OR REPLACE INTO transcripts (video_id, path, engine, language, n_words, created_at)"
                " VALUES (?, ?, ?, ?, ?, ?)",
                (video_id, path, engine, language, n_words, now_iso()),
            )

    # ── Clips ───────────────────────────────────────────────

    def replace_candidates(self, video_id: int, candidates: list[dict]) -> int:
        """Enregistre les candidats d'une vidéo en une transaction (idempotent)."""
        ts = now_iso()
        with self.tx() as c:
            c.execute("DELETE FROM clips WHERE video_id = ? AND status = 'candidate'", (video_id,))
            for cand in candidates:
                c.execute(
                    "INSERT OR IGNORE INTO clips (video_id, start, end, start_index, end_index, topic, score,"
                    " reason, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    (video_id, cand["start"], cand["end"], cand["start_index"], cand["end_index"],
                     cand["topic"], cand["score"], cand["reason"], ts, ts),
                )
        return len(candidates)

    def list_clips(self, video_id: int | None = None) -> list[sqlite3.Row]:
        if video_id is None:
            return self.conn.execute("SELECT * FROM clips ORDER BY video_id, start").fetchall()
        return self.conn.execute(
            "SELECT * FROM clips WHERE video_id = ? ORDER BY start", (video_id,)
        ).fetchall()

    def get_clip(self, clip_id: int) -> sqlite3.Row | None:
        return self.conn.execute("SELECT * FROM clips WHERE id = ?", (clip_id,)).fetchone()

    def update_clip(self, clip_id: int, **fields) -> None:
        if "status" in fields and fields["status"] not in CLIP_STATUSES:
            raise ValueError(f"statut de clip inconnu : {fields['status']}")
        fields["updated_at"] = now_iso()
        cols = ", ".join(f"{k} = ?" for k in fields)
        with self.tx() as c:
            c.execute(f"UPDATE clips SET {cols} WHERE id = ?", (*fields.values(), clip_id))

    def active_clips(self, video_id: int) -> list[sqlite3.Row]:
        """Clips encore en jeu (ni écartés pour la durée, ni rejetés)."""
        return self.conn.execute(
            "SELECT * FROM clips WHERE video_id = ? AND status IN ('candidate', 'approved') ORDER BY start",
            (video_id,),
        ).fetchall()

    def count_clips(self, video_id: int) -> dict[str, int]:
        rows = self.conn.execute("SELECT status, COUNT(*) n FROM clips WHERE video_id = ? GROUP BY status",
                                 (video_id,)).fetchall()
        return {r["status"]: r["n"] for r in rows}

    # ── Coûts ───────────────────────────────────────────────

    def add_cost(self, video_id: int | None, step: str, model: str | None, usd: float,
                 input_tokens: int = 0, output_tokens: int = 0,
                 cache_read_tokens: int = 0, cache_write_tokens: int = 0) -> None:
        with self.tx() as c:
            c.execute(
                "INSERT INTO costs (video_id, step, model, input_tokens, output_tokens, cache_read_tokens,"
                " cache_write_tokens, usd, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (video_id, step, model, input_tokens, output_tokens, cache_read_tokens,
                 cache_write_tokens, usd, now_iso()),
            )

    def video_cost(self, video_id: int) -> float:
        row = self.conn.execute("SELECT COALESCE(SUM(usd), 0) AS s FROM costs WHERE video_id = ?",
                                (video_id,)).fetchone()
        return float(row["s"])

    def total_cost(self) -> float:
        return float(self.conn.execute("SELECT COALESCE(SUM(usd), 0) AS s FROM costs").fetchone()["s"])
