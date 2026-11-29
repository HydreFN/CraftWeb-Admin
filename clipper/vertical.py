"""Export vertical 9:16 (Shorts, TikTok, Reels) : recadrage sur le visage, sous-titres incrustés.

- Recadrage : une image par seconde environ est analysée (détection de visages OpenCV) ;
  le cadre 9:16 est centré sur la position médiane du visage principal (fixe sur le clip,
  pour éviter les à-coups). Sans visage, le cadre est centré.
- Sous-titres : générés à partir des mots horodatés de la transcription (ASS, mot en cours
  surligné), incrustés par ffmpeg (libass) ; un .srt est aussi écrit à côté.
- Son : même normalisation −14 LUFS et fondus que les clips horizontaux ; NVENC si disponible.
"""
from __future__ import annotations

import json
import logging
import re
import statistics
import subprocess
import tempfile
from pathlib import Path

from .cut import NO_WINDOW, CutError, _run, audio_filter, encoder_args, measure_loudness, pick_encoder

log = logging.getLogger("clipper.vertical")

OUT_W, OUT_H = 1080, 1920


def probe_size(path: Path) -> tuple[int, int]:
    out = _run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                "-of", "json", str(path)]).stdout
    s = json.loads(out)["streams"][0]
    return int(s["width"]), int(s["height"])


def face_center(src: Path, start: float, end: float, samples: int = 12) -> float | None:
    """Position horizontale médiane (0..1) du plus grand visage détecté, ou None."""
    import cv2

    cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
    xs = []
    with tempfile.TemporaryDirectory(prefix="clipper-face-") as tmp:
        for k in range(samples):
            t = start + (end - start) * (k + 0.5) / samples
            img_path = Path(tmp) / f"f{k}.jpg"
            subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{t:.3f}", "-i", str(src),
                            "-frames:v", "1", "-vf", "scale=640:-2", str(img_path)],
                           capture_output=True, creationflags=NO_WINDOW)
            img = cv2.imread(str(img_path))
            if img is None:
                continue
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
            faces = cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=6, minSize=(40, 40))
            if len(faces):
                x, y, w, h = max(faces, key=lambda f: f[2] * f[3])
                xs.append((x + w / 2) / img.shape[1])
    return statistics.median(xs) if xs else None


def crop_box(w: int, h: int, center: float | None) -> tuple[int, int, int, int]:
    """(largeur, hauteur, x, y) du cadre 9:16 le plus grand possible, centré sur `center`."""
    cw = min(w, int(h * 9 / 16)) // 2 * 2
    ch = min(h, int(cw * 16 / 9)) // 2 * 2
    cx = (center if center is not None else 0.5) * w
    x = int(max(0, min(w - cw, cx - cw / 2))) // 2 * 2
    y = (h - ch) // 2 // 2 * 2
    return cw, ch, x, y


# ── Sous-titres ─────────────────────────────────────────────

def group_words(words: list[dict], start: float, end: float, per_line: int = 4, max_gap: float = 0.6) -> list[list[dict]]:
    """Regroupe les mots du clip en lignes courtes (pause, ponctuation ou nombre de mots)."""
    inside = [w for w in words if w["e"] > start and w["s"] < end]
    groups: list[list[dict]] = []
    cur: list[dict] = []
    for w in inside:
        if cur and (len(cur) >= per_line or w["s"] - cur[-1]["e"] > max_gap):
            groups.append(cur)
            cur = []
        cur.append(w)
        if re.search(r"[.!?…]$", w["w"]):
            groups.append(cur)
            cur = []
    if cur:
        groups.append(cur)
    return groups


def _ass_time(t: float) -> str:
    t = max(0.0, t)
    h, rem = divmod(t, 3600)
    m, s = divmod(rem, 60)
    return f"{int(h)}:{int(m):02d}:{s:05.2f}"


def _srt_time(t: float) -> str:
    t = max(0.0, t)
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def _ass_color(hex_color: str) -> str:
    c = hex_color.lstrip("#")
    return f"&H00{c[4:6]}{c[2:4]}{c[0:2]}".upper()


def _clean(text: str) -> str:
    return text.replace("\\", "").replace("{", "(").replace("}", ")")


def build_ass(words: list[dict], start: float, end: float, scfg: dict) -> str:
    """Sous-titres ASS « mot à mot » : la ligne entière, le mot prononcé surligné."""
    hl = _ass_color(scfg.get("highlight", "#FFE14D"))
    head = (
        "[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 0\n\n"
        "[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, "
        "Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, "
        "MarginL, MarginR, MarginV, Encoding\n"
        f"Style: Clip,{scfg.get('font', 'Arial')},{int(scfg.get('font_size', 80))},&H00FFFFFF,&H00FFFFFF,&H00000000,"
        "&H64000000,-1,0,0,0,100,100,0,0,1,6,2,2,60,60,430,1\n\n"
        "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n")
    lines = []
    for g in group_words(words, start, end, int(scfg.get("words_per_line", 4))):
        for i, w in enumerate(g):
            t0 = max(w["s"], start) - start
            t1 = (g[i + 1]["s"] if i + 1 < len(g) else w["e"]) - start
            t1 = min(t1, end - start)
            if t1 <= t0:
                continue
            text = " ".join((f"{{\\c{hl}}}{_clean(x['w']).upper()}{{\\c&H00FFFFFF&}}" if j == i else _clean(x["w"]).upper())
                            for j, x in enumerate(g))
            lines.append(f"Dialogue: 0,{_ass_time(t0)},{_ass_time(t1)},Clip,,0,0,0,,{text}")
    return head + "\n".join(lines) + "\n"


def build_srt(words: list[dict], start: float, end: float, per_line: int = 6) -> str:
    out = []
    for n, g in enumerate(group_words(words, start, end, per_line), 1):
        t0, t1 = max(g[0]["s"], start) - start, min(g[-1]["e"], end) - start
        out.append(f"{n}\n{_srt_time(t0)} --> {_srt_time(t1)}\n{' '.join(w['w'] for w in g)}\n")
    return "\n".join(out)


# ── Export ──────────────────────────────────────────────────

def export_vertical(src: Path, out: Path, start: float, end: float, words: list[dict], ccfg: dict, scfg: dict,
                    center: float | None = None, detect_face: bool = True) -> Path:
    """Écrit `out` (MP4 1080×1920) et `out.srt`. Ne refait rien si `out` existe."""
    if out.exists():
        return out
    out.parent.mkdir(parents=True, exist_ok=True)
    duration = end - start
    w, h = probe_size(src)
    if center is None and detect_face:
        center = face_center(src, start, end)
    cw, ch, x, y = crop_box(w, h, center)
    vf = f"crop={cw}:{ch}:{x}:{y},scale={OUT_W}:{OUT_H}:flags=lanczos,setsar=1"
    work = out.parent
    subs = out.with_suffix(".ass")
    if scfg.get("subtitles", True) and words:
        subs.write_text(build_ass(words, start, end, scfg), encoding="utf-8")
        # Chemin relatif (ffmpeg lancé dans le dossier) : évite l'échappement des chemins Windows (C\:/…).
        vf += f",subtitles={subs.name}"
    vf += ",format=yuv420p"
    out.with_suffix(".srt").write_text(build_srt(words, start, end), encoding="utf-8")
    measured = measure_loudness(src, start, duration, ccfg)
    tmp = out.with_name(out.stem + ".part.mp4")
    enc = pick_encoder(ccfg)

    def cmd(e: str) -> list[str]:
        return ["ffmpeg", "-hide_banner", "-nostats", "-y", "-ss", f"{start:.3f}", "-i", str(src.resolve()),
                "-t", f"{duration:.3f}", "-map", "0:v:0", "-map", "0:a:0", "-vf", vf,
                "-af", audio_filter(duration, measured, ccfg), *encoder_args(e, ccfg),
                "-c:a", "aac", "-b:a", ccfg["audio_bitrate"], "-ar", "48000", "-movflags", "+faststart", tmp.name]

    def run(e: str) -> None:
        proc = subprocess.run(cmd(e), cwd=work, capture_output=True, text=True, encoding="utf-8",
                              errors="replace", creationflags=NO_WINDOW)
        if proc.returncode != 0:
            raise CutError("ffmpeg (vertical) a échoué :\n" + "\n".join(proc.stderr.strip().splitlines()[-6:]))

    log.info("Export vertical %s (%.0f s, visage %s)", out.name, duration,
             "détecté" if center is not None else "non détecté : cadre centré")
    try:
        run(enc)
    except CutError as exc:
        if enc == "libx264":
            raise
        log.warning("Encodage GPU impossible, nouvel essai sur le processeur — %s", str(exc).splitlines()[-1])
        run("libx264")
    tmp.replace(out)
    return out
