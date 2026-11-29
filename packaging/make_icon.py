"""Génère l'icône de Clipper (PNG pour l'interface, ICO multi-tailles pour Windows)."""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent


def draw(size: int) -> Image.Image:
    s = size * 4  # suréchantillonnage pour des bords lisses
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    grad = Image.new("RGBA", (s, s))
    top, bottom = (122, 108, 255), (74, 56, 226)
    for y in range(s):
        t = y / (s - 1)
        grad.paste(tuple(int(a + (b - a) * t) for a, b in zip(top, bottom)) + (255,), (0, y, s, y + 1))
    mask = Image.new("L", (s, s), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 0.22), fill=255)
    img.paste(grad, (0, 0), mask)
    d = ImageDraw.Draw(img)
    # Pellicule : cadre blanc avec deux encoches, et triangle « lecture » coupé (le clip).
    m = s * 0.2
    d.rounded_rectangle([m, s * 0.28, s - m, s * 0.72], radius=int(s * 0.06), outline=(255, 255, 255, 255),
                        width=max(2, int(s * 0.055)))
    cx, cy, r = s * 0.5, s * 0.5, s * 0.13
    d.polygon([(cx - r * 0.8, cy - r), (cx - r * 0.8, cy + r), (cx + r * 1.1, cy)], fill=(255, 255, 255, 255))
    for x in (s * 0.2, s * 0.8):
        d.line([(x, s * 0.2), (x, s * 0.28)], fill=(255, 255, 255, 255), width=max(2, int(s * 0.055)))
        d.line([(x, s * 0.72), (x, s * 0.8)], fill=(255, 255, 255, 255), width=max(2, int(s * 0.055)))
    return img.resize((size, size), Image.LANCZOS)


def main(ico_out: Path) -> None:
    draw(256).save(ROOT / "clipper" / "static" / "icon.png")
    big = draw(256)
    sizes = [(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)]
    big.save(ico_out, sizes=sizes)
    big.save(ROOT / "clipper" / "static" / "icon.ico", sizes=sizes)  # icône de la fenêtre (WinForms)
    print("icônes écrites :", ROOT / "clipper" / "static" / "icon.png", ico_out)


if __name__ == "__main__":
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "packaging" / "clipper.ico")
