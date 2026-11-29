"""Empaquetage : le paquet installé doit contenir tous les sous-paquets et fichiers de l'interface."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def test_tous_les_sous_paquets_sont_empaquetes():
    # Dossiers de code Python sans __init__.py : setuptools ne les empaqueterait pas.
    code_dirs = {p.parent for p in (ROOT / "clipper").rglob("*.py") if "__pycache__" not in p.parts}
    assert all((d / "__init__.py").exists() for d in code_dirs), code_dirs
    found = {".".join(d.relative_to(ROOT).parts) for d in code_dirs}
    assert {"clipper", "clipper.radar", "clipper.radar.providers"} <= found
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
