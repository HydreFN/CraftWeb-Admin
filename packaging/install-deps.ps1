<#
  Clipper — installation et réparation des composants.

  Appelé par Setup.exe, par le raccourci « Réparer Clipper » et par l'écran « Composants ».
    -AppDir   dossier d'installation (contient bin\uv.exe et wheels\clipper-*.whl)
    -WhisperX installe uniquement WhisperX + PyTorch CUDA dans whisperx-env
    -Repair   réinstalle l'application, et WhisperX s'il était déjà installé
    -Quiet    ne jamais attendre l'utilisateur (installation silencieuse, interface)
#>
param(
  [Parameter(Mandatory = $true)][string]$AppDir,
  [switch]$WhisperX,
  [switch]$Repair,
  [switch]$Quiet
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$OutputEncoding = [Text.Encoding]::UTF8
try { $Host.UI.RawUI.WindowTitle = "Clipper — installation des composants" } catch {}

$PythonVersion = "3.12"
$Bin = Join-Path $AppDir "bin"
$Uv = Join-Path $Bin "uv.exe"
$Runtime = Join-Path $AppDir "runtime"
$WxEnv = Join-Path $AppDir "whisperx-env"
$LogDir = Join-Path $env:LOCALAPPDATA "Clipper"
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null
$Log = Join-Path $LogDir "install.log"

# Tout reste dans le dossier de l'application (Python compris) ; le cache uv dans le profil.
$env:UV_PYTHON_INSTALL_DIR = Join-Path $AppDir "python"
$env:UV_CACHE_DIR = Join-Path $LogDir "uv-cache"
$env:UV_PYTHON_PREFERENCE = "only-managed"
$env:UV_LINK_MODE = "copy"
$env:PATH = "$Bin;$env:PATH"

function Say($msg) {
  $line = "[{0}] {1}" -f (Get-Date -Format "HH:mm:ss"), $msg
  Write-Host $line
  Add-Content -Path $Log -Value $line -Encoding UTF8
}

function Fail($msg) {
  Say "ÉCHEC : $msg"
  Say "Journal complet : $Log"
  if (-not $Quiet) {
    Write-Host ""
    Write-Host "Une erreur est survenue. Vérifie ta connexion Internet puis relance « Réparer Clipper »" -ForegroundColor Red
    Write-Host "depuis le menu Démarrer. Appuie sur Entrée pour fermer cette fenêtre."
    [void](Read-Host)
  }
  exit 1
}

function Run($what, [string[]]$arguments) {
  Say $what
  # PowerShell 5.1 : avec « Stop », la moindre ligne sur stderr (progression d'uv) deviendrait une erreur.
  $ErrorActionPreference = "Continue"
  & $Uv @arguments 2>&1 | ForEach-Object {
    $text = "$_"
    if ($text.Trim()) { Write-Host "    $text"; Add-Content -Path $Log -Value "    $text" -Encoding UTF8 }
  }
  $code = $LASTEXITCODE
  $ErrorActionPreference = "Stop"
  if ($code -ne 0) { Fail "$what (code $code)" }
}

function Install-Base {
  $wheel = Get-ChildItem -Path (Join-Path $AppDir "wheels") -Filter "clipper-*.whl" | Sort-Object Name | Select-Object -Last 1
  if (-not $wheel) { Fail "paquet de l'application introuvable dans $AppDir\wheels" }
  Run "Installation de Python $PythonVersion…" @("python", "install", $PythonVersion)
  Run "Création de l'environnement de l'application…" @("venv", $Runtime, "--python", $PythonVersion, "--allow-existing")
  $py = Join-Path $Runtime "Scripts\python.exe"
  $spec = "clipper[gui] @ " + ([System.Uri]$wheel.FullName).AbsoluteUri
  Run "Installation de Clipper et de ses bibliothèques…" @("pip", "install", "--python", $py, "--reinstall-package", "clipper", $spec)
  $ErrorActionPreference = "Continue"
  $check = & $py -c "import clipper.gui, webview, cv2; print('ok')" 2>&1
  $code = $LASTEXITCODE
  $ErrorActionPreference = "Stop"
  if ($code -ne 0) { Fail "l'application ne démarre pas après installation : $check" }
  Say "Application installée."
}

function Install-WhisperX {
  Say "Installation de WhisperX + PyTorch (environ 3 Go avec CUDA, 5 à 15 minutes)…"
  $gpu = $null
  $ErrorActionPreference = "Continue"
  try { $gpu = (& nvidia-smi --query-gpu=name,driver_version --format=csv,noheader 2>$null | Select-Object -First 1) } catch {}
  $ErrorActionPreference = "Stop"
  if ($gpu) { Say "Carte NVIDIA détectée : $gpu — installation de la version CUDA." }
  else { Say "Aucune carte NVIDIA détectée : installation de la version processeur (plus lente)." }
  Run "Création de l'environnement WhisperX…" @("venv", $WxEnv, "--python", $PythonVersion, "--allow-existing")
  $py = Join-Path $WxEnv "Scripts\python.exe"
  # --torch-backend auto : uv choisit la build PyTorch adaptée au pilote NVIDIA (CUDA 12.x) ou au processeur.
  Run "Téléchargement de WhisperX et PyTorch…" @("pip", "install", "--python", $py, "--torch-backend", "auto", "whisperx>=3.8,<3.9")
  $ErrorActionPreference = "Continue"
  $check = & $py -c "import torch, whisperx; print('CUDA' if torch.cuda.is_available() else 'CPU', torch.__version__)" 2>&1
  $code = $LASTEXITCODE
  $ErrorActionPreference = "Stop"
  if ($code -ne 0) { Fail "WhisperX ne se charge pas : $check" }
  Say "WhisperX installé ($check)."
}

Say "──── Clipper : $(if ($WhisperX) { 'WhisperX' } elseif ($Repair) { 'réparation' } else { 'installation' }) dans $AppDir"
if (-not (Test-Path $Uv)) { Fail "uv.exe introuvable dans $Bin" }

if ($WhisperX) {
  Install-WhisperX
} else {
  Install-Base
  if ($Repair -and (Test-Path (Join-Path $WxEnv "Scripts\python.exe"))) { Install-WhisperX }
}
Say "Terminé."
exit 0
