; Inno Setup script for KontrolaZeriavovejDrahy
#define MyAppName "Kontrola žeriavovej dráhy"
#define MyAppVersion "1.0.0"
#define MyAppPublisher "TOM"
#define MyAppExeName "KontrolaZeriavovejDrahy.exe"

[Setup]
AppId={{8D2E8DA4-B89B-4E9A-9E8E-8A8533D2F80B}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
DefaultDirName={autopf}\KontrolaZeriavovejDrahy
DefaultGroupName={#MyAppName}
OutputDir=installer-dist
OutputBaseFilename=KontrolaZeriavovejDrahy-Setup
Compression=lzma
SolidCompression=yes
WizardStyle=modern

[Languages]
Name: "slovak"; MessagesFile: "compiler:Languages\Slovak.isl"

[Tasks]
Name: "desktopicon"; Description: "Vytvoriť ikonu na ploche"; GroupDescription: "Dodatočné úlohy:"; Flags: unchecked

[Files]
Source: "dist\{#MyAppExeName}"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "Spustiť aplikáciu"; Flags: nowait postinstall skipifsilent
