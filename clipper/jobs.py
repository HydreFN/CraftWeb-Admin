"""Traitements en arrière-plan pour l'interface : file d'attente, progression, annulation, journal."""
from __future__ import annotations

import collections
import logging
import queue
import subprocess
import threading
import time
from typing import Callable

from .config import Config
from .cut import NO_WINDOW
from .db import DB

log = logging.getLogger("clipper.jobs")


class LogBuffer(logging.Handler):
    """Garde les derniers messages du journal pour les afficher dans l'interface."""

    def __init__(self, size: int = 3000):
        super().__init__(level=logging.INFO)
        self.records: collections.deque = collections.deque(maxlen=size)
        self.seq = 0
        self._buf_lock = threading.Lock()  # pas « lock » : déjà utilisé par logging.Handler

    def emit(self, record: logging.LogRecord) -> None:
        try:
            msg = record.getMessage()
        except Exception:
            msg = str(record.msg)
        with self._buf_lock:
            self.seq += 1
            self.records.append({"seq": self.seq, "time": time.strftime("%H:%M:%S", time.localtime(record.created)),
                                 "level": record.levelno, "msg": msg})

    def since(self, after: int) -> list[dict]:
        with self._buf_lock:
            return [r for r in self.records if r["seq"] > after]


class JobManager:
    """Un seul travail à la fois (le GPU et le disque sont les goulets) ; les autres attendent en file."""

    def __init__(self, get_cfg: Callable[[], Config], after_install: Callable[[], None] | None = None):
        self.get_cfg = get_cfg
        self.after_install = after_install
        self.queue: queue.Queue = queue.Queue()
        self.pending: list[tuple[str, int | None]] = []
        self.current: dict | None = None
        self.cancel_event = threading.Event()
        self.lock = threading.Lock()
        self.proc: subprocess.Popen | None = None
        self.thread = threading.Thread(target=self._loop, name="clipper-jobs", daemon=True)
        self.thread.start()

    # ── API ─────────────────────────────────────────────────

    def submit_video(self, video_id: int) -> bool:
        with self.lock:
            job = ("video", video_id)
            if job in self.pending or (self.current and self.current.get("video_id") == video_id):
                return False
            self.pending.append(job)
        self.queue.put(job)
        return True

    def submit_install(self) -> bool:
        with self.lock:
            if ("install", None) in self.pending or (self.current and self.current["kind"] == "install"):
                return False
            self.pending.append(("install", None))
        self.queue.put(("install", None))
        return True

    def submit_fn(self, key: str, label: str, fn: Callable, video_id: int | None = None) -> bool:
        """Travail générique : fn(progress, cancel). Une seule occurrence de `key` à la fois."""
        with self.lock:
            if any(j[0] == "fn" and j[1] == key for j in self.pending) or \
               (self.current and self.current.get("key") == key):
                return False
            job = ("fn", key, label, fn, video_id)
            self.pending.append(job)
        self.queue.put(job)
        return True

    def cancel(self) -> None:
        """Interrompt le travail en cours et vide la file."""
        with self.lock:
            self.pending.clear()
            busy = self.current is not None
        while not self.queue.empty():
            try:
                self.queue.get_nowait()
            except queue.Empty:
                break
        if busy:
            self.cancel_event.set()
            if self.proc and self.proc.poll() is None:
                self.proc.kill()
            log.warning("Arrêt demandé : le traitement s'interrompt…")

    def status(self) -> dict:
        with self.lock:
            cur = {k: v for k, v in self.current.items() if k != "fn"} if self.current else None
            return {"current": cur,
                    "queued": [j[1] if j[0] == "video" else j[4] for j in self.pending
                               if j[0] == "video" or (j[0] == "fn" and j[4])],
                    "install_queued": ("install", None) in self.pending,
                    "tasks_queued": [j[2] for j in self.pending if j[0] == "fn"]}

    # ── Boucle ──────────────────────────────────────────────

    def _loop(self) -> None:
        while True:
            job = self.queue.get()
            kind = job[0]
            with self.lock:
                if job not in self.pending:
                    continue  # annulé entre-temps
                self.pending.remove(job)
                vid = job[1] if kind == "video" else (job[4] if kind == "fn" else None)
                self.current = {"kind": "task" if kind == "fn" else kind, "video_id": vid, "label": "Démarrage…",
                                "pct": None, "started": time.time()}
                if kind == "fn":
                    self.current.update(key=job[1], title=job[2])
            self.cancel_event.clear()
            try:
                if kind == "video":
                    self._run_video(vid)
                elif kind == "fn":
                    self._run_fn(job)
                else:
                    self._run_install()
            except Exception:
                log.exception("Erreur inattendue")
            finally:
                with self.lock:
                    self.current = None
                self.proc = None

    def _run_fn(self, job) -> None:
        from .pipeline import Cancelled

        _, key, label, fn, vid = job
        log.info("── %s", label)
        try:
            fn(self._progress, self.cancel_event.is_set)
        except (Cancelled, InterruptedError):
            log.warning("%s : interrompu", label)
        except Exception as exc:
            log.error("%s : échec — %s", label, exc)
            log.debug("Détail", exc_info=True)

    def _progress(self, video_id: int, label: str, pct: float | None) -> None:
        with self.lock:
            if self.current:
                self.current.update(label=label, pct=None if pct is None else round(pct, 1))

    def _run_video(self, video_id: int) -> None:
        from .pipeline import Cancelled, process_video

        cfg = self.get_cfg()
        db = DB(cfg.path("db"))  # connexion propre à ce fil d'exécution
        video = db.get_video(video_id)
        if not video:
            return
        log.info("── Traitement : %s", video["title"] or video["youtube_id"])
        try:
            ok = process_video(cfg, db, video_id, progress=self._progress, cancel=self.cancel_event.is_set)
            if ok:
                log.info("✔ %s : prêt pour la revue", video["title"] or video["youtube_id"])
        except Cancelled:
            pass

    def _run_install(self) -> None:
        from .system import install_whisperx_command

        cmd = install_whisperx_command()
        log.info("Installation de WhisperX + CUDA (environ 3 Go à télécharger, 5 à 15 minutes)…")
        self._progress(0, "Installation de WhisperX", None)
        self.proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
                                     encoding="utf-8", errors="replace", creationflags=NO_WINDOW)
        for line in self.proc.stdout:  # type: ignore[union-attr]
            line = line.strip()
            if line:
                log.info("installation : %s", line)
                self._progress(0, f"Installation : {line[:80]}", None)
        code = self.proc.wait()
        if self.cancel_event.is_set():
            log.warning("Installation interrompue.")
        elif code == 0:
            log.info("✔ WhisperX est installé.")
            if self.after_install:
                self.after_install()
        else:
            log.error("L'installation de WhisperX a échoué (code %s). Voir le journal ci-dessus.", code)
