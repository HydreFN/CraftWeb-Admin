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

$Bin = Join-Path $AppDir "bin"
$Uv = Join-Path $Bin "uv.exe"
$Runtime = Join-Path $AppDir "runtime"
$WxEnv = Join-Path $AppDir "whisperx-env"
$LogDir = Join-Path $env:LOCALAPPDATA "Clipper"
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null
$Log = Join-Path $LogDir "install.log"

# Python 3.12 est livré dans Setup.exe (python-runtime) : uv ne télécharge ni n'installe aucun Python,
# donc aucune jonction de dossier (certains Windows 11 les refusent : erreur 448). Cache uv dans le profil.
$Python = Join-Path $AppDir "python-runtime\python.exe"
$env:UV_CACHE_DIR = Join-Path $LogDir "uv-cache"
$env:UV_PYTHON_DOWNLOADS = "never"
$env:UV_LINK_MODE = "copy"
# Réseau : certificats du magasin Windows (indispensable si un antivirus ou un proxy d'entreprise inspecte
# le HTTPS : Kaspersky, Avast, ESET, Bitdefender…), délais longs pour PyTorch CUDA (≈ 2,5 Go), tentatives.
$env:UV_SYSTEM_CERTS = "1"
$env:UV_HTTP_TIMEOUT = "900"
$env:UV_HTTP_RETRIES = "8"
$env:UV_CONCURRENT_DOWNLOADS = "4"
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

function Use-SystemProxy {
  # uv n'utilise pas le proxy configuré dans Windows : on le lui transmet s'il y en a un.
  if ($env:HTTPS_PROXY -or $env:HTTP_PROXY) { Say "Proxy déjà défini : $($env:HTTPS_PROXY)$($env:HTTP_PROXY)"; return }
  try {
    $target = [Uri]"https://pypi.org/"
    $proxy = [System.Net.WebRequest]::GetSystemWebProxy().GetProxy($target)
    if ($proxy -and $proxy.Host -ne $target.Host) {
      $env:HTTPS_PROXY = $proxy.AbsoluteUri.TrimEnd("/")
      $env:HTTP_PROXY = $env:HTTPS_PROXY
      Say "Proxy Windows détecté et utilisé : $($env:HTTPS_PROXY)"
    }
  } catch {}
}

function Test-Network {
  # Diagnostic clair avant les téléchargements : quel site est injoignable, et pourquoi.
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $sites = @(
    @{ Name = "PyPI (bibliothèques Python)"; Url = "https://pypi.org/simple/pip/" },
    @{ Name = "PyPI (téléchargements)"; Url = "https://files.pythonhosted.org/" }
  )
  if ($WhisperX) { $sites += @{ Name = "PyTorch (CUDA)"; Url = "https://download.pytorch.org/whl/" } }
  $ok = $true
  foreach ($s in $sites) {
    try {
      Invoke-WebRequest -Uri $s.Url -Method Head -UseBasicParsing -TimeoutSec 30 | Out-Null
      Say "Connexion OK : $($s.Name)"
    } catch {
      # Une réponse HTTP (404, 403…) prouve que le serveur est joignable ; seul un échec réseau compte.
      if ($_.Exception.Response) {
        Say "Connexion OK : $($s.Name)"
      } else {
        $ok = $false
        Say "Connexion IMPOSSIBLE : $($s.Name) — $($_.Exception.Message)"
      }
    }
  }
  if (-not $ok) {
    Say "Pistes : vérifier la connexion Internet ; désactiver temporairement l'analyse HTTPS de l'antivirus ou le VPN ;"
    Say "autoriser pypi.org, files.pythonhosted.org et download.pytorch.org dans le pare-feu."
  }
}

function Run($what, [string[]]$arguments, [int]$attempts = 3) {
  for ($n = 1; $n -le $attempts; $n++) {
    if ($n -eq 1) { Say $what } else { Say "$what — nouvel essai $n/$attempts dans 15 s…"; Start-Sleep -Seconds 15 }
    # PowerShell 5.1 : avec « Stop », la moindre ligne sur stderr (progression d'uv) deviendrait une erreur.
    $ErrorActionPreference = "Continue"
    & $Uv @arguments 2>&1 | ForEach-Object {
      $text = "$_"
      if ($text.Trim()) { Write-Host "    $text"; Add-Content -Path $Log -Value "    $text" -Encoding UTF8 }
    }
    $code = $LASTEXITCODE
    $ErrorActionPreference = "Stop"
    if ($code -eq 0) { return }
  }
  Fail "$what (code $code) — souvent un problème réseau : voir les pistes ci-dessus et relancer « Réparer Clipper »"
}

function New-Env($dir, $label) {
  # Un environnement créé par une version précédente (autre Python) ou à moitié créé est refait à neuf.
  $cfg = Join-Path $dir "pyvenv.cfg"
  $expected = Split-Path $Python -Parent
  if (Test-Path $dir) {
    $home_ = ""
    if (Test-Path $cfg) {
      $m = Select-String -Path $cfg -Pattern '^home\s*=\s*(.+)$' | Select-Object -First 1
      if ($m) { $home_ = $m.Matches[0].Groups[1].Value.Trim().TrimEnd("\") }
    }
    if ($home_ -ne $expected -or -not (Test-Path (Join-Path $dir "Scripts\python.exe"))) {
      Say "$label : environnement existant incomplet ou d'une ancienne version, recréation."
      Remove-Item -Recurse -Force $dir -ErrorAction SilentlyContinue
    }
  }
  Run "Création de l'environnement $label…" @("venv", $dir, "--python", $Python, "--allow-existing")
}

function Install-Base {
  $wheel = Get-ChildItem -Path (Join-Path $AppDir "wheels") -Filter "clipper-*.whl" | Sort-Object Name | Select-Object -Last 1
  if (-not $wheel) { Fail "paquet de l'application introuvable dans $AppDir\wheels" }
  New-Env $Runtime "de l'application"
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
  New-Env $WxEnv "WhisperX"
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
if (-not (Test-Path $Python)) { Fail "Python embarqué introuvable ($Python) : réinstalle Clipper avec le dernier Setup.exe" }
Use-SystemProxy
Test-Network

if ($WhisperX) {
  Install-WhisperX
} else {
  Install-Base
  if ($Repair -and (Test-Path (Join-Path $WxEnv "Scripts\python.exe"))) { Install-WhisperX }
}
Say "Terminé."
exit 0
