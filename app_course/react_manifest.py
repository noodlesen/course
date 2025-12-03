# courses/react_manifest.py
import json
from pathlib import Path
from django.conf import settings

_manifest = None

def load_manifest():
    global _manifest
    if _manifest is None:
        manifest_path = Path(settings.BASE_DIR) / "static/react/.vite/manifest.json"
        with open(manifest_path) as f:
            _manifest = json.load(f)
    return _manifest
