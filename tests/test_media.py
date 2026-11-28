"""Découpe (loudness, durée, format) et miniatures, sur des médias synthétiques."""
import json
import re
import subprocess

import pytest
from PIL import Image

from clipper.config import DEFAULTS
from clipper.cut import cut_clip, probe_duration
from clipper.thumbs import best_frame, frame_times, render_thumbnail


@pytest.fixture(scope="module")
def src(tmp_path_factory):
    """60 s, 640×480 (4:3, pour vérifier les bandes noires), son à −30 dBFS environ."""
    p = tmp_path_factory.mktemp("m") / "src.mkv"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "testsrc=size=640x480:rate=25:duration=60",
                    "-f", "lavfi", "-i", "sine=frequency=300:duration=60,volume=0.05",
                    "-c:v", "libx264", "-preset", "ultrafast", "-c:a", "aac", str(p)], check=True)
    return p


def loudness(path):
    err = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?\d+\.\d) LUFS", err)[-1])


def test_decoupe_precise_normalisee_en_1080p(src, tmp_path):
    ccfg = {**DEFAULTS["cut"], "preset": "ultrafast", "crf": 35}
    out = cut_clip(src, tmp_path / "c.mp4", 10.04, 30.56, ccfg)
    assert probe_duration(out) == pytest.approx(20.52, abs=0.05)
    info = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-of", "json", str(out)],
                                     capture_output=True, text=True).stdout)
    v = [s for s in info["streams"] if s["codec_type"] == "video"][0]
    a = [s for s in info["streams"] if s["codec_type"] == "audio"][0]
    assert (v["width"], v["height"], v["pix_fmt"]) == (1920, 1080, "yuv420p")
    assert a["sample_rate"] == "48000"
    assert loudness(out) == pytest.approx(-14, abs=1.0)
    mtime = out.stat().st_mtime
    cut_clip(src, out, 10.04, 30.56, ccfg)  # idempotent : pas de réencodage
    assert out.stat().st_mtime == mtime


def test_instants_des_images():
    t = frame_times(100, 200, 10)
    assert len(t) == 10 and t[0] > 105 and t[-1] < 195


def test_choix_image_visage_avant_nettete():
    assert best_frame([(900, 0), (300, 1), (500, 2), (100, 0)]) == 2
    assert best_frame([(10, 0), (50, 0)]) == 1


def test_miniature_format_et_poids(tmp_path):
    # Bruit aléatoire : pire cas pour la compression JPEG.
    import os
    frame = tmp_path / "f.png"
    Image.frombytes("RGB", (1280, 720), os.urandom(1280 * 720 * 3)).save(frame)
    out = render_thumbnail(frame, "Le secret des pros", tmp_path / "t.jpg", DEFAULTS["thumbnail"])
    img = Image.open(out)
    assert img.size == (1280, 720) and img.format == "JPEG"
    assert out.stat().st_size < 2 * 1024 * 1024
