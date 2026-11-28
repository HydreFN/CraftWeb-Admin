"""Miniatures : 10 images extraites, la plus nette avec un visage est retenue, texte posé avec Pillow."""
from __future__ import annotations

import io
import logging
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

from .cut import NO_WINDOW

log = logging.getLogger("clipper.thumbs")

THUMB_W, THUMB_H = 1280, 720
MAX_BYTES = 2 * 1024 * 1024  # limite YouTube : 2 Mo

# Polices grasses courantes, essayées dans l'ordre si config.yaml n'en impose pas.
FALLBACK_FONTS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/Library/Fonts/Arial Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]


# ── Extraction et choix de l'image ──────────────────────────

def frame_times(start: float, end: float, n: int = 10) -> list[float]:
    """n instants répartis dans le clip, en évitant les 5 % du début et de la fin."""
    d = end - start
    a, b = start + d * 0.05, end - d * 0.05
    return [round(a + (b - a) * (k + 0.5) / n, 3) for k in range(n)]


def extract_frames(src: Path, out_dir: Path, start: float, end: float, n: int = 10) -> list[Path]:
    """Extrait n images en 1280×720 (recadrage centré). Idempotent."""
    out_dir.mkdir(parents=True, exist_ok=True)
    paths = []
    for k, t in enumerate(frame_times(start, end, n)):
        p = out_dir / f"frame_{k:02d}.jpg"
        if not p.exists():
            vf = (f"scale={THUMB_W}:{THUMB_H}:force_original_aspect_ratio=increase,"
                  f"crop={THUMB_W}:{THUMB_H}")
            proc = subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{t:.3f}",
                                   "-i", str(src), "-frames:v", "1", "-vf", vf, "-q:v", "2", str(p)],
                                  capture_output=True, text=True, creationflags=NO_WINDOW)
            if proc.returncode != 0 or not p.exists():
                log.warning("Image à %.1f s non extraite : %s", t, proc.stderr.strip()[-200:])
                continue
        paths.append(p)
    return paths


def score_frame(path: Path) -> tuple[float, int]:
    """(netteté, nombre de visages). Netteté = variance du laplacien ; visages = cascade de Haar."""
    import cv2

    img = cv2.imread(str(path))
    if img is None:
        return 0.0, 0
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    sharp = float(cv2.Laplacian(gray, cv2.CV_64F).var())
    cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
    faces = cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=6, minSize=(80, 80))
    return sharp, len(faces)


def best_frame(scores: list[tuple[float, int]]) -> int:
    """La plus nette parmi celles qui ont un visage ; à défaut, la plus nette tout court."""
    if not scores:
        return 0
    with_face = [i for i, (_, f) in enumerate(scores) if f > 0]
    pool = with_face or list(range(len(scores)))
    return max(pool, key=lambda i: scores[i][0])


# ── Texte ───────────────────────────────────────────────────

def _font(tcfg: dict, size: int) -> ImageFont.FreeTypeFont:
    candidates = ([tcfg["font"]] if tcfg.get("font") else []) + FALLBACK_FONTS
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default(size)


def _wrap(draw: ImageDraw.ImageDraw, text: str, font, max_w: int) -> list[str]:
    """Répartit les mots sur le moins de lignes possible dans la largeur donnée."""
    lines, cur = [], ""
    for word in text.split():
        trial = f"{cur} {word}".strip()
        if not cur or draw.textlength(trial, font=font) <= max_w:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def _hex(color: str, alpha: int = 255) -> tuple[int, int, int, int]:
    c = color.lstrip("#")
    return int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), alpha


def render_thumbnail(frame: Path, text: str, out: Path, tcfg: dict) -> Path:
    """Pose `text` sur l'image et enregistre un JPEG 1280×720 de moins de 2 Mo."""
    img = Image.open(frame).convert("RGB")
    if img.size != (THUMB_W, THUMB_H):
        img = img.resize((THUMB_W, THUMB_H), Image.LANCZOS)
    if tcfg.get("uppercase", True):
        text = text.upper()
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    pad = int(tcfg["margin"])
    max_w = int(THUMB_W * tcfg["max_width"])
    size = int(tcfg["font_size"])
    # Police réduite jusqu'à tenir sur `max_lines` lignes.
    while True:
        font = _font(tcfg, size)
        lines = _wrap(draw, text, font, max_w)
        if len(lines) <= tcfg["max_lines"] or size <= 40:
            break
        size -= 6
    line_h = int(size * 1.08)
    block_h = line_h * len(lines)
    block_w = max(int(draw.textlength(line, font=font)) for line in lines) if lines else 0

    pos = tcfg["position"]  # bottom-left, top-left, bottom-right, top-right, center
    x = pad if "left" in pos else (THUMB_W - block_w - pad if "right" in pos else (THUMB_W - block_w) // 2)
    y = pad if pos.startswith("top") else (THUMB_H - block_h - pad if pos.startswith("bottom")
                                           else (THUMB_H - block_h) // 2)

    if tcfg.get("box_opacity", 0) > 0:
        bp = int(size * 0.25)
        draw.rectangle([x - bp, y - bp, x + block_w + bp, y + block_h + bp],
                       fill=_hex(tcfg["box_color"], int(255 * tcfg["box_opacity"])))
    for i, line in enumerate(lines):
        draw.text((x, y + i * line_h), line, font=font, fill=_hex(tcfg["color"]),
                  stroke_width=int(tcfg["stroke_width"]), stroke_fill=_hex(tcfg["stroke_color"]))

    final = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    out.parent.mkdir(parents=True, exist_ok=True)
    for quality in (92, 85, 75, 65, 50):
        buf = io.BytesIO()
        final.save(buf, "JPEG", quality=quality, optimize=True, progressive=True)
        if buf.tell() <= MAX_BYTES:
            break
    tmp = out.with_name(out.stem + ".part.jpg")
    tmp.write_bytes(buf.getvalue())
    tmp.replace(out)
    return out


def make_thumbnail(src: Path, work_dir: Path, start: float, end: float, text: str,
                   tcfg: dict, frame_index: int | None = None) -> tuple[Path, list[Path], int]:
    """Extrait les images, choisit la meilleure (sauf choix imposé) et pose le texte.

    Renvoie (miniature, images candidates, indice retenu).
    """
    frames = extract_frames(src, work_dir / "frames", start, end, int(tcfg.get("n_frames", 10)))
    if not frames:
        raise RuntimeError("aucune image extraite pour la miniature")
    if frame_index is None or not 0 <= frame_index < len(frames):
        frame_index = best_frame([score_frame(f) for f in frames])
    thumb = render_thumbnail(frames[frame_index], text, work_dir / "thumbnail.jpg", tcfg)
    return thumb, frames, frame_index
