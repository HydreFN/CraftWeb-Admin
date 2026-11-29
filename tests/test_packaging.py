"""Empaquetage : le paquet installé doit contenir tous les sous-paquets et fichiers de l'interface."""
from pathlib import Path

from setuptools import find_packages

ROOT = Path(__file__).resolve().parent.parent


def test_tous_les_sous_paquets_sont_empaquetes():
    expected = {".".join(p.relative_to(ROOT).parts[:-1]) for p in (ROOT / "clipper").rglob("__init__.py")}
    found = set(find_packages(str(ROOT), include=["clipper*"]))
    assert expected == found
    assert {"clipper.radar", "clipper.radar.providers"} <= found
    text = (ROOT / "pyproject.toml").read_text(encoding="utf-8")
    assert 'include = ["clipper*"]' in text and 'packages = ["clipper"]' not in text


def test_fichiers_de_l_interface_presents():
    static = {p.name for p in (ROOT / "clipper" / "static").iterdir()}
    assert {"app.css", "common.js", "dashboard.js", "radar.js", "review.js", "settings.js", "components.js",
            "icon.png", "icon.ico"} <= static
    templates = {p.name for p in (ROOT / "clipper" / "templates").iterdir()}
    assert {"base.html", "dashboard.html", "radar.html", "video.html", "settings.html", "components.html"} <= templates
    for name in ("selection.md", "titles.md", "radar_metadata.md", "radar_moments.md"):
        assert (ROOT / "prompts" / name).exists()
