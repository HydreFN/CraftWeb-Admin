"""Transcription WhisperX exécutée dans un processus séparé.

Ce script n'importe rien de Clipper : il tourne avec le Python de l'environnement
WhisperX (torch + CUDA), distinct de celui de l'application. Il écrit les segments
alignés (et diarisés) en JSON et signale sa progression sur la sortie standard :

    PROGRESS <étape> <pourcentage>
    INFO <message>

Usage : python whisper_worker.py <média> <sortie.json> <options.json>
"""
from __future__ import annotations

import gc
import json
import os
import sys
from pathlib import Path


def say(kind: str, msg: str) -> None:
    print(f"{kind} {msg}", flush=True)


def _cuda_dll_dirs() -> None:
    """Windows : rend les DLL CUDA/cuDNN livrées avec torch visibles pour ctranslate2."""
    if os.name != "nt":
        return
    import torch

    lib = Path(torch.__file__).parent / "lib"
    if lib.is_dir():
        os.add_dll_directory(str(lib))
        os.environ["PATH"] = str(lib) + os.pathsep + os.environ.get("PATH", "")


def free_gpu() -> None:
    gc.collect()
    try:
        import torch

        if torch.cuda.is_available():
            torch.cuda.empty_cache()
    except Exception:
        pass


def main(media: str, out: str, opts_path: str) -> int:
    opts = json.loads(Path(opts_path).read_text(encoding="utf-8"))
    os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
    _cuda_dll_dirs()
    import torch

    device = opts.get("device") or "auto"
    if device == "auto":
        device = "cuda" if torch.cuda.is_available() else "cpu"
    compute = opts.get("compute_type") or "auto"
    if compute == "auto":
        compute = "float16" if device == "cuda" else "int8"
    if device == "cuda":
        # TF32 : nettement plus rapide sur les cartes Ampere/Ada (RTX 30/40), précision suffisante.
        torch.backends.cuda.matmul.allow_tf32 = True
        torch.backends.cudnn.allow_tf32 = True
        say("INFO", f"GPU : {torch.cuda.get_device_name(0)} — {compute}")
    else:
        say("INFO", f"Pas de GPU CUDA : transcription sur processeur ({compute}), ce sera lent")

    import whisperx

    language = opts.get("language") or None
    say("PROGRESS", "chargement 0")
    say("INFO", f"Chargement du modèle {opts['model']} (téléchargé au premier usage)…")
    model = whisperx.load_model(opts["model"], device, compute_type=compute, language=language)
    audio = whisperx.load_audio(media)
    result = model.transcribe(audio, batch_size=int(opts.get("batch_size", 16)), language=language,
                              progress_callback=lambda p: say("PROGRESS", f"transcription {p:.1f}"))
    language = result.get("language") or language
    del model
    free_gpu()

    say("INFO", f"Alignement des mots ({language})…")
    align_model, meta = whisperx.load_align_model(language_code=language, device=device)
    result = whisperx.align(result["segments"], align_model, meta, audio, device,
                            return_char_alignments=False,
                            progress_callback=lambda p: say("PROGRESS", f"alignement {p:.1f}"))
    del align_model
    free_gpu()

    token = opts.get("hf_token") or os.environ.get("HF_TOKEN")
    if opts.get("diarize", True) and token:
        say("PROGRESS", "locuteurs 0")
        say("INFO", "Diarisation des locuteurs…")
        from whisperx.diarize import DiarizationPipeline

        pipeline = DiarizationPipeline(token=token, device=device)
        diar = pipeline(audio, min_speakers=opts.get("min_speakers"), max_speakers=opts.get("max_speakers"))
        result = whisperx.assign_word_speakers(diar, result)
        del pipeline
        free_gpu()
        say("PROGRESS", "locuteurs 100")
    elif opts.get("diarize", True):
        say("INFO", "Jeton Hugging Face absent : pas de diarisation (un seul locuteur)")

    tmp = Path(out + ".part")
    tmp.write_text(json.dumps({"language": language, "segments": result["segments"]}, ensure_ascii=False),
                   encoding="utf-8")
    tmp.replace(out)
    say("PROGRESS", "terminé 100")
    return 0


def check() -> int:
    """Diagnostic rapide pour l'écran « Composants »."""
    _cuda_dll_dirs()
    info = {}
    try:
        import torch

        info["torch"] = torch.__version__
        info["cuda"] = torch.cuda.is_available()
        info["cuda_version"] = torch.version.cuda
        if info["cuda"]:
            info["gpu"] = torch.cuda.get_device_name(0)
            info["vram_gb"] = round(torch.cuda.get_device_properties(0).total_memory / 1024 ** 3, 1)
    except Exception as exc:
        info["error"] = f"torch : {exc}"
    try:
        from importlib.metadata import version

        import whisperx  # noqa: F401

        info["whisperx"] = version("whisperx")
    except Exception as exc:
        info.setdefault("error", f"whisperx : {exc}")
    print(json.dumps(info), flush=True)
    return 0


if __name__ == "__main__":
    if len(sys.argv) == 2 and sys.argv[1] == "--check":
        sys.exit(check())
    if len(sys.argv) != 4:
        print(__doc__, file=sys.stderr)
        sys.exit(2)
    sys.exit(main(*sys.argv[1:]))
