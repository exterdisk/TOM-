@echo off
setlocal

REM Build EXE if it does not exist.
if not exist "dist\KontrolaZeriavovejDrahy.exe" (
  echo EXE not found. Building EXE first...
  call build_exe.bat
  if errorlevel 1 (
    echo [ERROR] EXE build failed.
    exit /b 1
  )
)

REM Detect Inno Setup compiler.
set ISCC_PATH=%ProgramFiles(x86)%\Inno Setup 6\ISCC.exe
if not exist "%ISCC_PATH%" (
  set ISCC_PATH=%ProgramFiles%\Inno Setup 6\ISCC.exe
)

if not exist "%ISCC_PATH%" (
  echo [ERROR] Inno Setup 6 not found.
  echo Install from: https://jrsoftware.org/isdl.php
  exit /b 1
)

"%ISCC_PATH%" installer.iss
if errorlevel 1 (
  echo [ERROR] Installer build failed.
  exit /b 1
)

echo.
echo Installer ready in installer-dist\KontrolaZeriavovejDrahy-Setup.exe
