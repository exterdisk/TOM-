from __future__ import annotations

import os
import sys

import webview


def resource_path(filename: str) -> str:
    """Return absolute path that works both in source mode and PyInstaller bundle."""
    base_dir = getattr(sys, '_MEIPASS', os.path.abspath(os.path.dirname(__file__)))
    return os.path.join(base_dir, filename)


def main() -> None:
    index_path = resource_path('index.html')
    webview.create_window(
        'Kontrola žeriavovej dráhy',
        index_path,
        width=1440,
        height=900,
        min_size=(1100, 700),
    )
    webview.start()


if __name__ == '__main__':
    main()
