"""Exécution en arrière-plan du Trend Radar et mode Auto Radar.

Les scans et analyses (réseau) ont leur propre file, distincte du traitement vidéo (GPU) :
un scan n'attend jamais la fin d'une transcription, et inversement.
"""
from __future__ import annotations

import collections
import logging
import queue
import threading
import time
from typing import Callable

from ..db import DB
from ..notify import notify
from .engine import Radar
from .store import now

log = logging.getLogger("clipper.radar")

INTERVALS = {15: "Toutes les 15 minutes", 30: "Toutes les 30 minutes", 60: "Toutes les heures",
             360: "Toutes les 6 heures", 1440: "Tous les jours"}


class RadarRunner:
    def __init__(self, get_cfg: Callable, transport=None, keys: dict | None = None, installed: bool = False,
                 start_scheduler: bool = True):
        self.get_cfg = get_cfg
        self.transport, self.keys, self.installed = transport, keys, installed
        self.queue: queue.Queue = queue.Queue()
        self.lock = threading.Lock()
        self.pending: list[str] = []
        self.current: dict | None = None
        self.cancel_event = threading.Event()
        self.last_result: dict | None = None
        self.alerts: collections.deque = collections.deque(maxlen=50)
        self.last_auto: float = 0.0
        self.stop_event = threading.Event()
        threading.Thread(target=self._loop, name="radar", daemon=True).start()
        if start_scheduler:
            threading.Thread(target=self._scheduler, name="auto-radar", daemon=True).start()

    def radar(self, db: DB) -> Radar:
        return Radar(self.get_cfg(), db.conn, transport=self.transport, keys=self.keys)

    # ── File ───────────────────────────────────────────────

    def submit(self, key: str, label: str, fn: Callable) -> bool:
        with self.lock:
            if key in self.pending or (self.current and self.current["key"] == key):
                return False
            self.pending.append(key)
        self.queue.put((key, label, fn))
        return True

    def submit_scan(self, params: dict, auto: bool = False) -> bool:
        def run(radar: Radar, progress, cancel):
            res = radar.scan(params, progress=progress, cancel=cancel, auto=auto)
            self.last_result = res
            self.check_alerts(radar)
            return res
        return self.submit("scan", "Scan automatique" if auto else "Scan des tendances", run)

    def cancel(self) -> None:
        self.cancel_event.set()

    def status(self) -> dict:
        with self.lock:
            return {"current": dict(self.current) if self.current else None, "pending": list(self.pending),
                    "last_result": self.last_result, "last_auto": self.last_auto or None,
                    "alerts": list(self.alerts)}

    def _loop(self) -> None:
        while True:
            key, label, fn = self.queue.get()
            with self.lock:
                if key in self.pending:
                    self.pending.remove(key)
                self.current = {"key": key, "label": label, "step": "Démarrage…", "pct": None, "started": time.time()}
            self.cancel_event.clear()
            db = DB(self.get_cfg().path("db"))
            try:
                fn(self.radar(db), self._progress, self.cancel_event.is_set)
            except InterruptedError:
                log.warning("Trend Radar : %s interrompu", label.lower())
            except Exception as exc:
                log.error("Trend Radar : %s en échec — %s", label.lower(), exc)
                log.debug("Détail", exc_info=True)
            finally:
                db.conn.close()
                with self.lock:
                    self.current = None

    def _progress(self, step: str, pct: float | None) -> None:
        with self.lock:
            if self.current:
                self.current.update(step=step, pct=pct)

    # ── Auto Radar ─────────────────────────────────────────

    def auto_due(self, t: float | None = None) -> bool:
        auto = self.get_cfg().get("radar", {}).get("auto", {})
        if not auto.get("enabled"):
            return False
        interval = int(auto.get("interval_minutes", 60)) * 60
        return (t or time.time()) - self.last_auto >= interval

    def _scheduler(self) -> None:
        time.sleep(20)  # laisser l'application démarrer
        while not self.stop_event.is_set():
            try:
                if self.auto_due():
                    self.last_auto = time.time()
                    params = self.get_cfg()["radar"]["auto"].get("params") or {}
                    if self.submit_scan(params, auto=True):
                        log.info("Auto Radar : nouveau scan lancé")
            except Exception:
                log.exception("Auto Radar")
            self.stop_event.wait(30)

    def check_alerts(self, radar: Radar) -> list[dict]:
        """Vidéos au-dessus des seuils et pas encore signalées -> notification Windows + alerte dans l'appli."""
        auto = radar.cfg["radar"]["auto"]
        rows = radar.conn.execute(
            "SELECT id, title, score, confidence, platform, url FROM radar_items WHERE notified = 0 AND dismissed = 0 "
            "AND score >= ? AND confidence >= ? AND last_seen >= ? ORDER BY score DESC",
            (float(auto.get("notify_score", 85)), float(auto.get("notify_min_confidence", 50)), now() - 3600)).fetchall()
        out = []
        for r in rows[:5]:
            alert = {"id": r["id"], "title": r["title"], "score": r["score"], "confidence": r["confidence"],
                     "platform": r["platform"], "url": r["url"], "ts": now()}
            self.alerts.appendleft(alert)
            notify(f"Trend Radar : {r['score']:.0f}/100", f"{r['title']} ({r['platform']})", r["url"], self.installed)
            out.append(alert)
        if rows:
            radar.conn.executemany("UPDATE radar_items SET notified = 1 WHERE id = ?", [(r["id"],) for r in rows])
            radar.conn.commit()
        return out
