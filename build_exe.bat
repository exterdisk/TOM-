@echo off
setlocal

REM Build Windows .exe for the crane runway app.
py -m pip install -r requirements-desktop.txt
if errorlevel 1 (
  echo [ERROR] Failed to install dependencies.
  exit /b 1
)

py -m PyInstaller --noconfirm --onefile --windowed ^
  --add-data "index.html;." ^
  --add-data "styles.css;." ^
  --add-data "app.js;." ^
  --name KontrolaZeriavovejDrahy ^
  desktop_app.py

if errorlevel 1 (
  echo [ERROR] EXE build failed.
  exit /b 1
)

echo.
echo Build complete. EXE is in dist\KontrolaZeriavovejDrahy.exe
