"""
Modal deployment entrypoint for RoadSense (Flask + PyTorch + React Liquid Glass UI).

Usage:
    pip install modal
    modal setup          # login sekali lewat browser (GitHub/Google)
    modal deploy modal_app.py
"""

import os
import sys
from pathlib import Path

import modal

ROOT = Path(__file__).resolve().parent

image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install(
        "torch>=2.2.0",
        "torchvision>=0.17.0",
        extra_index_url="https://download.pytorch.org/whl/cpu",
    )
    .pip_install(
        "Flask>=3.0.0",
        "pillow>=10.2.0",
        "numpy>=1.26.0",
    )
    .env({"PYTHONUNBUFFERED": "1", "PYTHONDONTWRITEBYTECODE": "1"})
    .add_local_file(ROOT / "app.py", remote_path="/app/app.py")
    .add_local_dir(ROOT / "src", remote_path="/app/src", ignore=["__pycache__", "*.pyc"])
    .add_local_dir(ROOT / "models", remote_path="/app/models", ignore=[".gitkeep"])
    .add_local_dir(ROOT / "reports", remote_path="/app/reports", ignore=[".gitkeep"])
    .add_local_dir(ROOT / "static", remote_path="/app/static", ignore=[".gitkeep"])
    .add_local_dir(ROOT / "templates", remote_path="/app/templates")
    .add_local_dir(ROOT / "frontend" / "dist", remote_path="/app/frontend/dist")
)

app = modal.App("roadsense")


@app.function(
    image=image,
    cpu=2.0,
    memory=4096,
    scaledown_window=300,
)
@modal.concurrent(max_inputs=16)
@modal.wsgi_app()
def web():
    if "/app" not in sys.path:
        sys.path.insert(0, "/app")
    os.chdir("/app")

    from app import app as flask_app

    return flask_app
