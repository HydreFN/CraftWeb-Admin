"""Transcription horodatée au mot, avec locuteurs, mise en cache (jamais deux fois).

Moteur v1 : WhisperX en local (`pip install -e .[whisperx]`). Un autre moteur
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
    name = "whisperx"

    def __init__(self, tcfg: dict):
        self.cfg = tcfg

    def _device(self) -> tuple[str, str]:
        device = self.cfg.get("device", "auto")
        if device == "auto":
            import torch
            device = "cuda" if torch.cuda.is_available() else "cpu"
        compute = self.cfg.get("compute_type", "auto")
        if compute == "auto":
            compute = "float16" if device == "cuda" else "int8"
        return device, compute

    def transcribe(self, media_path: Path) -> dict:
        try:
            import whisperx
        except ImportError as exc:  # message clair plutôt qu'une trace Python
            raise RuntimeError("WhisperX n'est pas installé : pip install -e '.[whisperx]'") from exc

        device, compute = self._device()
        language = self.cfg.get("language") or None
        log.info("WhisperX %s sur %s (%s)…", self.cfg["model"], device, compute)
        audio = whisperx.load_audio(str(media_path))
        model = whisperx.load_model(self.cfg["model"], device, compute_type=compute, language=language)
        result = model.transcribe(audio, batch_size=int(self.cfg.get("batch_size", 16)), language=language)
        language = result.get("language") or language
        del model

        log.info("Alignement des mots (%s)…", language)
        align_model, meta = whisperx.load_align_model(language_code=language, device=device)
        result = whisperx.align(result["segments"], align_model, meta, audio, device,
                                return_char_alignments=False)
        del align_model

        if self.cfg.get("diarize", True):
            token = os.environ.get("HF_TOKEN")
            if not token:
                log.warning("HF_TOKEN absent : diarisation ignorée, un seul locuteur")
            else:
                log.info("Diarisation des locuteurs…")
                pipeline = _diarization_pipeline(whisperx, token, device)
                diar = pipeline(audio, min_speakers=self.cfg.get("min_speakers"),
                                max_speakers=self.cfg.get("max_speakers"))
                result = whisperx.assign_word_speakers(diar, result)

        return {"language": language, "words": normalize_words(result["segments"])}


def _diarization_pipeline(whisperx, token: str, device: str):
    """L'emplacement et la signature de DiarizationPipeline varient selon la version de WhisperX."""
    try:
        from whisperx.diarize import DiarizationPipeline
    except ImportError:
        DiarizationPipeline = whisperx.DiarizationPipeline  # anciennes versions
    try:
        return DiarizationPipeline(token=token, device=device)
    except TypeError:
        return DiarizationPipeline(use_auth_token=token, device=device)


def get_transcriber(cfg: Config) -> Transcriber:
    engine = cfg["transcription"]["engine"]
    if engine == "whisperx":
        return WhisperXTranscriber(cfg["transcription"])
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
