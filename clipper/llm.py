"""Appels à l'API Anthropic : sortie JSON structurée, suivi des jetons et du coût."""
from __future__ import annotations

import json
import logging
import re
from dataclasses import dataclass
from pathlib import Path

log = logging.getLogger("clipper.llm")

FALLBACK_BETA = "server-side-fallback-2026-07-01"


class LLMError(RuntimeError):
    pass


@dataclass
class LLMResult:
    data: dict
    model: str
    input_tokens: int = 0
    output_tokens: int = 0
    cache_read_tokens: int = 0
    cache_write_tokens: int = 0
    usd: float = 0.0


def render_prompt(path: Path, **values) -> str:
    """Remplace les `{{nom}}` du gabarit Markdown par les valeurs fournies."""
    text = Path(path).read_text(encoding="utf-8")
    # Vérification sur le gabarit seul (le texte injecté peut contenir des accolades).
    missing = sorted(set(re.findall(r"{{(\w+)}}", text)) - set(values))
    if missing:
        raise LLMError(f"variables non remplies dans {Path(path).name} : {', '.join(missing)}")
    for key, value in values.items():
        text = text.replace("{{" + key + "}}", str(value))
    return text


def parse_json_text(text: str) -> dict:
    """Extrait l'objet JSON d'une réponse, même entourée de ```json ou de texte parasite."""
    text = text.strip()
    fence = re.search(r"```(?:json)?\s*(.*?)```", text, re.S)
    if fence:
        text = fence.group(1).strip()
    if not text.startswith("{"):
        first, last = text.find("{"), text.rfind("}")
        if first == -1 or last <= first:
            raise LLMError("aucun objet JSON dans la réponse de Claude")
        text = text[first:last + 1]
    try:
        data = json.loads(text)
    except json.JSONDecodeError as exc:
        raise LLMError(f"JSON invalide renvoyé par Claude : {exc}") from exc
    if not isinstance(data, dict):
        raise LLMError("la réponse de Claude n'est pas un objet JSON")
    return data


def estimate_usd(pricing: dict, model: str, input_tokens: int, output_tokens: int,
                 cache_read: int = 0, cache_write: int = 0) -> float:
    """Coût en dollars. Cache : écriture ×1,25 et lecture ×0,1 du tarif d'entrée."""
    p = pricing.get(model)
    if p is None:
        # Modèle de repli ou inconnu : on prend le tarif le plus élevé connu (estimation prudente).
        p = max(pricing.values(), key=lambda x: x["input"]) if pricing else {"input": 0, "output": 0}
    return (input_tokens * p["input"] + cache_write * p["input"] * 1.25
            + cache_read * p["input"] * 0.1 + output_tokens * p["output"]) / 1_000_000


def call_json(prompt: str, schema: dict, step_cfg: dict, pricing: dict,
              fallbacks: bool = True, client=None) -> LLMResult:
    """Envoie `prompt` et renvoie la réponse JSON validée par l'API contre `schema`."""
    import anthropic

    client = client or anthropic.Anthropic(max_retries=4)
    kwargs = dict(
        model=step_cfg["model"],
        max_tokens=int(step_cfg.get("max_tokens", 16000)),
        messages=[{"role": "user", "content": prompt}],
        thinking={"type": "adaptive"},
        output_config={
            "effort": step_cfg.get("effort", "high"),
            "format": {"type": "json_schema", "schema": schema},
        },
    )
    if fallbacks:
        kwargs.update(betas=[FALLBACK_BETA], fallbacks="default")

    # Streaming : évite les délais d'attente HTTP sur les longues transcriptions.
    with client.beta.messages.stream(**kwargs) as stream:
        msg = stream.get_final_message()

    if msg.stop_reason == "refusal":
        raise LLMError("Claude a décliné la requête (refus de sécurité)")
    if msg.stop_reason == "max_tokens":
        raise LLMError("réponse tronquée : augmenter llm.<étape>.max_tokens dans config.yaml")

    text = "".join(b.text for b in msg.content if getattr(b, "type", None) == "text")
    u = msg.usage
    res = LLMResult(
        data=parse_json_text(text),
        model=msg.model,
        input_tokens=u.input_tokens or 0,
        output_tokens=u.output_tokens or 0,
        cache_read_tokens=getattr(u, "cache_read_input_tokens", 0) or 0,
        cache_write_tokens=getattr(u, "cache_creation_input_tokens", 0) or 0,
    )
    if msg.model != step_cfg["model"]:
        log.warning("Réponse servie par le modèle de repli %s", msg.model)
    res.usd = estimate_usd(pricing, msg.model, res.input_tokens, res.output_tokens,
                           res.cache_read_tokens, res.cache_write_tokens)
    log.info("Claude (%s) : %d jetons entrée, %d sortie, ~%.3f $",
             msg.model, res.input_tokens, res.output_tokens, res.usd)
    return res
