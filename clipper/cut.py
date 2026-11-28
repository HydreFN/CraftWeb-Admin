"""Découpe ffmpeg : précise à la frame, 1080p 16:9, fondu audio, normalisation −14 LUFS.

Deux passes loudnorm : la première mesure le segment, la seconde applique une
normalisation linéaire avec ces mesures (plus fidèle qu'une passe dynamique).
"""
from __future__ import annotations

import json
import logging
import re
import subprocess
from pathlib import Path

log = logging.getLogger("clipper.cut")


class CutError(RuntimeError):
    pass


def _run(cmd: list[str]) -> subprocess.CompletedProcess:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        tail = "\n".join(proc.stderr.strip().splitlines()[-6:])
        raise CutError(f"ffmpeg a échoué :\n{tail}")
    return proc


def probe_duration(path: Path) -> float:
    out = _run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "default=nw=1:nk=1", str(path)]).stdout.strip()
    return float(out)


def measure_loudness(src: Path, start: float, duration: float, ccfg: dict) -> dict:
    """Première passe loudnorm : mesures du segment (I, TP, LRA, seuil, offset)."""
    lufs, tp, lra = ccfg["loudness_lufs"], ccfg["true_peak"], ccfg["lra"]
    proc = _run(["ffmpeg", "-hide_banner", "-nostats", "-ss", f"{start:.3f}", "-t", f"{duration:.3f}",
                 "-i", str(src), "-vn", "-af", f"loudnorm=I={lufs}:TP={tp}:LRA={lra}:print_format=json",
                 "-f", "null", "-"])
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", proc.stderr, re.S)
    if not m:
        raise CutError("mesure de loudness introuvable dans la sortie ffmpeg")
    return json.loads(m.group(0))


def audio_filter(duration: float, measured: dict | None, ccfg: dict) -> str:
    lufs, tp, lra = ccfg["loudness_lufs"], ccfg["true_peak"], ccfg["lra"]
    fade = ccfg["audio_fade"]
    norm = f"loudnorm=I={lufs}:TP={tp}:LRA={lra}"
    # Segment silencieux : input_i = -inf, la passe linéaire n'a pas de sens.
    if measured and measured.get("input_i") not in ("-inf", "inf", None):
        norm += (f":measured_I={measured['input_i']}:measured_TP={measured['input_tp']}"
                 f":measured_LRA={measured['input_lra']}:measured_thresh={measured['input_thresh']}"
                 f":offset={measured['target_offset']}:linear=true")
    # Fondus après la normalisation, pour qu'ils restent propres.
    out_start = max(0.0, duration - fade)
    return (f"{norm},aresample=48000,"
            f"afade=t=in:st=0:d={fade},afade=t=out:st={out_start:.3f}:d={fade}")


def video_filter(ccfg: dict) -> str:
    """Mise à l'échelle dans 1920×1080 sans déformation, bandes noires si besoin."""
    w, h = ccfg["width"], ccfg["height"]
    return (f"scale={w}:{h}:force_original_aspect_ratio=decrease:flags=lanczos,"
            f"pad={w}:{h}:(ow-iw)/2:(oh-ih)/2:black,setsar=1,format=yuv420p")


def cut_clip(src: Path, out: Path, start: float, end: float, ccfg: dict) -> Path:
    """Produit `out` (MP4 H.264/AAC). Ne refait rien si le fichier existe déjà."""
    if out.exists():
        return out
    duration = end - start
    out.parent.mkdir(parents=True, exist_ok=True)
    measured = measure_loudness(src, start, duration, ccfg)
    tmp = out.with_name(out.stem + ".part.mp4")
    # -ss avant -i avec réencodage : recherche rapide ET précise à la frame (ffmpeg ≥ 2.1).
    cmd = ["ffmpeg", "-hide_banner", "-nostats", "-y", "-ss", f"{start:.3f}", "-i", str(src),
           "-t", f"{duration:.3f}", "-map", "0:v:0", "-map", "0:a:0",
           "-vf", video_filter(ccfg), "-af", audio_filter(duration, measured, ccfg),
           "-c:v", "libx264", "-preset", ccfg["preset"], "-crf", str(ccfg["crf"]),
           "-profile:v", "high", "-c:a", "aac", "-b:a", ccfg["audio_bitrate"], "-ar", "48000",
           "-movflags", "+faststart", str(tmp)]
    log.info("Découpe %s (%.1f s)…", out.name, duration)
    _run(cmd)
    tmp.replace(out)
    return out
