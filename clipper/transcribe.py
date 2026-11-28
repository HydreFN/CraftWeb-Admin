"""Transcription horodatée au mot, avec locuteurs, mise en cache (jamais deux fois).

Moteur v1 : WhisperX en local, dans un processus séparé (`whisper_worker.py`). Un autre moteur
(Deepgram…) peut être ajouté en implémentant `Transcriber.transcribe`.
"""
from __future__ import annotations

import json
import logging
import os
from pathlib import Path
from typing import Protocol

from .config import Config
from .transcript import normalize_words

log = logging.getLogger("clipper.transcribe")


class Transcriber(Protocol):
    name: str

    def transcribe(self, media_path: Path) -> dict:
        """Renvoie {"language": "fr", "words": [{"w", "s", "e", "spk"}, ...]}."""


class WhisperXTranscriber:
    """Lance `whisper_worker.py` dans un sous-processus.

    Avantages : l'environnement WhisperX (torch + CUDA, ~3 Go) reste séparé de
    l'application, la mémoire GPU est entièrement rendue à la fin, un plantage
    CUDA ne fait pas tomber l'interface, et la transcription peut être annulée.
    """

    name = "whisperx"

    def __init__(self, tcfg: dict, python: str | None = None, progress=None, cancel=None):
        self.cfg = tcfg
        self.python = python or whisper_python(tcfg)
        self.progress = progress   # progress(étape, pourcentage)
        self.cancel = cancel       # cancel() -> bool : True pour interrompre
        self.worker = Path(__file__).with_name("whisper_worker.py")

    def transcribe(self, media_path: Path) -> dict:
        import subprocess
        import sys
        import tempfile

        worker = self.worker
        opts = {k: self.cfg.get(k) for k in ("model", "language", "device", "compute_type", "batch_size",
                                              "diarize", "min_speakers", "max_speakers")}
        opts["hf_token"] = os.environ.get("HF_TOKEN")
        with tempfile.TemporaryDirectory(prefix="clipper-wx-") as tmp:
            opts_path, out = Path(tmp) / "opts.json", Path(tmp) / "out.json"
            opts_path.write_text(json.dumps(opts), encoding="utf-8")
            cmd = [self.python, "-u", str(worker), str(media_path), str(out), str(opts_path)]
            log.info("WhisperX %s (processus séparé)…", self.cfg["model"])
            flags = 0x08000000 if sys.platform == "win32" else 0  # CREATE_NO_WINDOW
            proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
                                    encoding="utf-8", errors="replace", creationflags=flags)
            tail: list[str] = []
            for line in proc.stdout:  # type: ignore[union-attr]
                line = line.rstrip()
                if self.cancel and self.cancel():
                    proc.kill()
                    raise RuntimeError("transcription annulée")
                if line.startswith("PROGRESS "):
                    step, _, pct = line[9:].rpartition(" ")
                    if self.progress:
                        try:
                            self.progress(step, float(pct))
                        except ValueError:
                            pass
                elif line.startswith("INFO "):
                    log.info("WhisperX : %s", line[5:])
                elif line:
                    tail = (tail + [line])[-15:]
                    log.debug("WhisperX : %s", line)
            code = proc.wait()
            if code != 0 or not out.exists():
                detail = "\n".join(tail[-6:]) or f"code {code}"
                raise RuntimeError(f"WhisperX a échoué :\n{detail}")
            raw = json.loads(out.read_text(encoding="utf-8"))
        return {"language": raw.get("language"), "words": normalize_words(raw["segments"])}


def whisper_python(tcfg: dict) -> str:
    """Python de l'environnement WhisperX : config, sinon variable d'environnement, sinon celui-ci."""
    import sys

    return tcfg.get("python") or os.environ.get("CLIPPER_WHISPER_PYTHON") or sys.executable


def get_transcriber(cfg: Config, progress=None, cancel=None) -> Transcriber:
    engine = cfg["transcription"]["engine"]
    if engine == "whisperx":
        return WhisperXTranscriber(cfg["transcription"], progress=progress, cancel=cancel)
    raise ValueError(f"Moteur de transcription inconnu : {engine}")


def transcript_path(cfg: Config, youtube_id: str) -> Path:
    return cfg.video_dir(youtube_id) / "transcript.json"


def load_transcript(path: Path | str) -> dict:
    return json.loads(Path(path).read_text(encoding="utf-8"))


def transcribe_cached(cfg: Config, youtube_id: str, media_path: Path,
                      transcriber: Transcriber | None = None) -> tuple[Path, dict]:
    """Transcrit si et seulement si aucune transcription n'existe déjà sur disque."""
    out = transcript_path(cfg, youtube_id)
    if out.exists():
        log.info("%s : transcription en cache, rien à refaire", youtube_id)
        return out, load_transcript(out)
    transcriber = transcriber or get_transcriber(cfg)
    data = transcriber.transcribe(media_path)
    data["engine"] = transcriber.name
    if not data.get("words"):
        raise RuntimeError("transcription vide (aucun mot reconnu)")
    tmp = out.with_suffix(".json.part")
    tmp.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    tmp.replace(out)  # écriture atomique : pas de fichier à moitié écrit après un crash
    log.info("%s : %d mots transcrits", youtube_id, len(data["words"]))
    return out, data
