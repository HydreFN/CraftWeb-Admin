<#
  Télécharge les outils embarqués dans Setup.exe : uv, FFmpeg (build NVENC) et deno.
  Utilisé par l'intégration continue : packaging\fetch-tools.ps1 -Out build\payload\bin
#>
param([Parameter(Mandatory = $true)][string]$Out)
$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
New-Item -ItemType Directory -Force -Path $Out | Out-Null
$tmp = Join-Path $env:RUNNER_TEMP "clipper-tools"
New-Item -ItemType Directory -Force -Path $tmp | Out-Null

function Fetch($url, $name) {
  $zip = Join-Path $tmp $name
  Write-Host "Téléchargement $url"
  Invoke-WebRequest -Uri $url -OutFile $zip -UseBasicParsing
  $dir = Join-Path $tmp ([IO.Path]::GetFileNameWithoutExtension($name))
  Expand-Archive -Path $zip -DestinationPath $dir -Force
  return $dir
}

# uv : installe Python et les bibliothèques chez l'utilisateur.
$d = Fetch "https://github.com/astral-sh/uv/releases/latest/download/uv-x86_64-pc-windows-msvc.zip" "uv.zip"
Get-ChildItem $d -Recurse -Filter "uv.exe" | Select-Object -First 1 | Copy-Item -Destination $Out

# deno : runtime JavaScript dont yt-dlp a besoin pour YouTube.
$d = Fetch "https://github.com/denoland/deno/releases/latest/download/deno-x86_64-pc-windows-msvc.zip" "deno.zip"
Get-ChildItem $d -Recurse -Filter "deno.exe" | Select-Object -First 1 | Copy-Item -Destination $Out

# FFmpeg : build BtbN « gpl-shared » de la dernière version stable (NVENC/CUDA inclus).
$assets = (gh release view latest --repo BtbN/FFmpeg-Builds --json assets | ConvertFrom-Json).assets
$asset = $assets | Where-Object { $_.name -match '^ffmpeg-n\d+\.\d+-latest-win64-gpl-shared-\d+\.\d+\.zip$' } |
  Sort-Object name | Select-Object -Last 1
if (-not $asset) { throw "build FFmpeg introuvable" }
$d = Fetch $asset.url $asset.name
$binDir = Get-ChildItem $d -Recurse -Directory -Filter "bin" | Select-Object -First 1
Get-ChildItem $binDir.FullName -File | Where-Object { $_.Name -ne "ffplay.exe" } | Copy-Item -Destination $Out

Get-ChildItem $Out | Format-Table Name, Length
& (Join-Path $Out "ffmpeg.exe") -hide_banner -encoders | Select-String "nvenc"
