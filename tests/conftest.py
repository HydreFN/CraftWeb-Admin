"""Fixtures communes : config isolée dans un dossier temporaire."""
from pathlib import Path

import pytest

from clipper.config import load_config
from clipper.db import DB

ROOT = Path(__file__).resolve().parent.parent


@pytest.fixture
def cfg(tmp_path):
    (tmp_path / "config.yaml").write_text(
        f"paths:\n  data_dir: {tmp_path}/data\n  db: {tmp_path}/data/c.db\n"
        f"  log: {tmp_path}/data/c.log\n  prompts_dir: {ROOT}/prompts\n",
        encoding="utf-8",
    )
    return load_config(tmp_path / "config.yaml")


@pytest.fixture
def db(cfg):
    return DB(cfg.path("db"))


def make_sentences(n: int, dur: float = 10.0) -> list[dict]:
    """n phrases consécutives de `dur` secondes."""
    return [{"i": i, "start": i * dur, "end": (i + 1) * dur, "spk": "S1", "text": f"Phrase {i}."}
            for i in range(n)]
