; Clipper — installateur Windows (Inno Setup 6).
; Compilé par .github/workflows/windows-release.yml :
;   ISCC /DAppVersion=x.y.z packaging\clipper.iss
; Le dossier build\payload contient : bin\ (uv, ffmpeg, ffprobe, deno), python-runtime\ (Python 3.12),
; wheels\, defaults\, scripts\, clipper.ico

#ifndef AppVersion
  #define AppVersion "0.0.0"
#endif

[Setup]
AppId={{6C2B9F0E-4C55-4D1B-9E3A-7A1D2C9B5E41}
AppName=Clipper
AppVersion={#AppVersion}
AppVerName=Clipper {#AppVersion}
AppPublisher=Clipper
AppComments=Transforme des vidéos YouTube longues en clips de 2 à 5 minutes.
DefaultDirName={localappdata}\Programs\Clipper
DefaultGroupName=Clipper
DisableProgramGroupPage=yes
; Installation pour l'utilisateur courant : pas besoin de droits administrateur,
; et l'application peut installer WhisperX elle-même plus tard.
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0
OutputDir=..\build
OutputBaseFilename=Clipper-Setup-{#AppVersion}
SetupIconFile=..\build\payload\clipper.ico
UninstallDisplayIcon={app}\clipper.ico
UninstallDisplayName=Clipper
WizardStyle=modern
Compression=lzma2/ultra64
SolidCompression=yes
CloseApplications=yes
SetupLogging=yes

[Languages]
Name: "french"; MessagesFile: "compiler:Languages\French.isl"

[CustomMessages]
french.DepsBase=Installation de Python et de l'application (quelques minutes, connexion Internet requise)…
french.DepsWhisperX=Installation de WhisperX + CUDA (environ 3 Go, 5 à 15 minutes)…

[Tasks]
Name: "desktopicon"; Description: "Créer un raccourci sur le bureau"; GroupDescription: "Raccourcis :"
Name: "whisperx"; Description: "Installer WhisperX + CUDA maintenant (environ 3 Go à télécharger, conseillé)"; GroupDescription: "Transcription :"

[Files]
Source: "..\build\payload\*"; DestDir: "{app}"; Flags: recursesubdirs createallsubdirs ignoreversion

[Icons]
Name: "{group}\Clipper"; Filename: "{app}\runtime\Scripts\pythonw.exe"; Parameters: "-m clipper.gui"; WorkingDir: "{app}"; IconFilename: "{app}\clipper.ico"; Comment: "Créer des clips à partir de vidéos longues"; AppUserModelID: "Clipper.Desktop"
Name: "{autodesktop}\Clipper"; Filename: "{app}\runtime\Scripts\pythonw.exe"; Parameters: "-m clipper.gui"; WorkingDir: "{app}"; IconFilename: "{app}\clipper.ico"; Comment: "Créer des clips à partir de vidéos longues"; Tasks: desktopicon
Name: "{group}\Réparer Clipper"; Filename: "{sys}\WindowsPowerShell\v1.0\powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{app}\scripts\install-deps.ps1"" -AppDir ""{app}"" -Repair"; WorkingDir: "{app}"; IconFilename: "{app}\clipper.ico"
Name: "{group}\Désinstaller Clipper"; Filename: "{uninstallexe}"

[Run]
Filename: "{sys}\WindowsPowerShell\v1.0\powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{app}\scripts\install-deps.ps1"" -AppDir ""{app}"" {code:QuietFlag}"; StatusMsg: "{cm:DepsBase}"; Flags: waituntilterminated
Filename: "{sys}\WindowsPowerShell\v1.0\powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{app}\scripts\install-deps.ps1"" -AppDir ""{app}"" -WhisperX {code:QuietFlag}"; StatusMsg: "{cm:DepsWhisperX}"; Flags: waituntilterminated; Tasks: whisperx
Filename: "{app}\runtime\Scripts\pythonw.exe"; Parameters: "-m clipper.gui"; WorkingDir: "{app}"; Description: "Lancer Clipper"; Flags: postinstall nowait skipifsilent

[UninstallDelete]
; Environnements créés après l'installation (les vidéos et réglages de l'utilisateur sont conservés).
Type: filesandordirs; Name: "{app}\runtime"
Type: filesandordirs; Name: "{app}\whisperx-env"
Type: filesandordirs; Name: "{app}\python"
Type: filesandordirs; Name: "{app}\python-runtime"

[Code]
function QuietFlag(Param: String): String;
begin
  if WizardSilent then Result := '-Quiet' else Result := '';
end;

function InitializeSetup(): Boolean;
begin
  Result := True;
end;
