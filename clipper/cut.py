"""Découpe ffmpeg : précise à la frame, 1080p 16:9, fondu audio, normalisation −14 LUFS.

Deux passes loudnorm : la première mesure le segment, la seconde applique une
normalisation linéaire avec ces mesures (plus fidèle qu'une passe dynamique).
"""
from __future__ import annotations

import functools
import json
import logging
import re
import subprocess
import sys
from pathlib import Path

log = logging.getLogger("clipper.cut")


class CutError(RuntimeError):
    pass


# Sous Windows, ne pas ouvrir de fenêtre console à chaque appel ffmpeg depuis l'interface.
NO_WINDOW = 0x08000000 if sys.platform == "win32" else 0


def _run(cmd: list[str]) -> subprocess.CompletedProcess:
    proc = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace",
                          creationflags=NO_WINDOW)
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


@functools.lru_cache(maxsize=1)
def nvenc_available() -> bool:
    """Vrai si ffmpeg sait encoder en H.264 sur une carte NVIDIA (NVENC) sur cette machine."""
    try:
        _run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i",
              "color=c=black:s=256x144:d=0.2", "-c:v", "h264_nvenc", "-f", "null", "-"])
        return True
    except (CutError, OSError):
        return False


def pick_encoder(ccfg: dict) -> str:
    """'h264_nvenc' (GPU) ou 'libx264' (processeur), selon `cut.encoder` (auto, nvenc, x264)."""
    choice = ccfg.get("encoder", "auto")
    if choice == "x264":
        return "libx264"
    if choice == "nvenc" or (choice == "auto" and nvenc_available()):
        return "h264_nvenc"
    return "libx264"


def encoder_args(encoder: str, ccfg: dict) -> list[str]:
    if encoder == "h264_nvenc":
        # Qualité constante (cq ≈ crf), préréglage p5 (lent/qualité) : très rapide sur RTX.
        return ["-c:v", "h264_nvenc", "-preset", ccfg.get("nvenc_preset", "p5"), "-tune", "hq",
                "-rc", "vbr", "-cq", str(ccfg.get("nvenc_cq", 19)), "-b:v", "0",
                "-profile:v", "high", "-spatial-aq", "1"]
    return ["-c:v", "libx264", "-preset", ccfg["preset"], "-crf", str(ccfg["crf"]), "-profile:v", "high"]


def cut_clip(src: Path, out: Path, start: float, end: float, ccfg: dict) -> Path:
    """Produit `out` (MP4 H.264/AAC). Ne refait rien si le fichier existe déjà.

    Sur carte NVIDIA : décodage et encodage sur le GPU, puis repli automatique sur le
    processeur si le GPU échoue (pilote trop ancien, codec non pris en charge…).
    """
    if out.exists():
        return out
    duration = end - start
    out.parent.mkdir(parents=True, exist_ok=True)
    measured = measure_loudness(src, start, duration, ccfg)
    tmp = out.with_name(out.stem + ".part.mp4")
    encoder = pick_encoder(ccfg)

    def command(enc: str) -> list[str]:
        # Décodage matériel si on encode sur GPU ; ffmpeg revient au logiciel si le codec n'est pas géré.
        hw = ["-hwaccel", "cuda"] if enc == "h264_nvenc" and ccfg.get("hwaccel", True) else []
        # -ss avant -i avec réencodage : recherche rapide ET précise à la frame (ffmpeg ≥ 2.1).
        return (["ffmpeg", "-hide_banner", "-nostats", "-y", *hw, "-ss", f"{start:.3f}", "-i", str(src),
                 "-t", f"{duration:.3f}", "-map", "0:v:0", "-map", "0:a:0",
                 "-vf", video_filter(ccfg), "-af", audio_filter(duration, measured, ccfg),
                 *encoder_args(enc, ccfg),
                 "-c:a", "aac", "-b:a", ccfg["audio_bitrate"], "-ar", "48000",
                 "-movflags", "+faststart", str(tmp)])

    log.info("Découpe %s (%.1f s, %s)…", out.name, duration, "GPU NVENC" if encoder == "h264_nvenc" else "CPU x264")
    try:
        _run(command(encoder))
    except CutError as exc:
        if encoder == "libx264":
            raise
        log.warning("Encodage GPU impossible, nouvel essai sur le processeur — %s", str(exc).splitlines()[-1])
        _run(command("libx264"))
    tmp.replace(out)
    return out
