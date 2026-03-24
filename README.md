# TOM- – prototyp kontroly žeriavovej dráhy

Jednoduchá web aplikácia, ktorá simuluje workflow:

1. konfigurácia merania,
2. náhľad smerových/výškových pomerov,
3. medzikrok **PARAMETRE**,
4. vygenerovanie technickej správy,
5. tlač / uloženie do PDF (cez systémové tlačové dialógové okno).

## Rýchle spustenie (bez inštalácie)

Stačí otvoriť `index.html` v prehliadači.

## Spustenie cez lokálny server (voliteľné)

```bash
python3 -m http.server 8080
```

potom navštív: `http://localhost:8080`.

---

## Windows EXE build

Ak chceš z toho mať `.exe` súbor:

1. Nainštaluj Python pre Windows (cez `py`).
2. V CMD otvor priečinok projektu.
3. Spusť:

```bat
build_exe.bat
```

Skript:
- doinštaluje závislosti (`pywebview`, `pyinstaller`),
- vytvorí EXE aplikáciu,
- výsledok bude v: `dist\KontrolaZeriavovejDrahy.exe`.

Použité súbory pre EXE:
- `desktop_app.py`
- `requirements-desktop.txt`
- `build_exe.bat`


## Windows inštalátor (.exe Setup)

Ak chceš klasický inštalátor (Next/Next/Finish):

1. Najprv nainštaluj **Inno Setup 6**: https://jrsoftware.org/isdl.php
2. V CMD spusti:

```bat
build_installer.bat
```

Skript automaticky:
- overí/vytvorí `dist\KontrolaZeriavovejDrahy.exe`,
- spustí Inno Setup kompiláciu (`installer.iss`),
- vytvorí inštalačku v: `installer-dist\KontrolaZeriavovejDrahy-Setup.exe`.

## Poznámka

Aktuálne hodnoty odchýlok sú simulované (demo). Výpočtové pravidlá a limity je možné upraviť v `app.js` podľa firemnej metodiky a interných vzorov technických správ.
