"""Journalisation en français, console + fichier."""
from __future__ import annotations

import logging
from pathlib import Path

FORMAT = "%(asctime)s %(levelname)-7s %(name)s — %(message)s"
NIVEAUX = {"DEBUG": "DEBUG", "INFO": "INFO", "WARNING": "ALERTE", "ERROR": "ERREUR", "CRITICAL": "CRITIQUE"}


class _FrenchLevels(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        record.levelname = NIVEAUX.get(record.levelname, record.levelname)
        return super().format(record)


def setup_logging(log_file: Path | None = None, verbose: bool = False) -> None:
    root = logging.getLogger()
    if getattr(root, "_clipper_ready", False):
        return
    root.setLevel(logging.DEBUG if verbose else logging.INFO)
    fmt = _FrenchLevels(FORMAT, datefmt="%Y-%m-%d %H:%M:%S")
    console = logging.StreamHandler()
    console.setFormatter(fmt)
    root.addHandler(console)
    if log_file:
        log_file.parent.mkdir(parents=True, exist_ok=True)
        fh = logging.FileHandler(log_file, encoding="utf-8")
        fh.setFormatter(fmt)
        root.addHandler(fh)
    # Bibliothèques bavardes ramenées au silence.
    for name in ("httpx", "httpcore", "anthropic", "urllib3", "googleapiclient"):
        logging.getLogger(name).setLevel(logging.WARNING)
    root._clipper_ready = True  # type: ignore[attr-defined]
