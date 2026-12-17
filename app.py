"""Flask web application for RoadSense road damage classification & Grad-CAM."""

from __future__ import annotations

import gzip
import io
import json
import os
from functools import lru_cache
from pathlib import Path
from typing import Any, Dict, List, Tuple

from flask import Flask, Response, jsonify, render_template, request, send_from_directory
from PIL import Image, UnidentifiedImageError

from src.config import (
    CLASS_INFO,
    CLASS_NAMES,
    IMG_SIZE,
    MODEL_REGISTRY,
    MODELS_DIR,
    REPORTS_DIR,
    SAMPLES_DIR,
)
from src.models import RoadSenseEngine, compute_ensemble

FRONTEND_DIST_DIR = Path(__file__).resolve().parent / "frontend" / "dist"

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}
REPORT_CHARTS = [
    "model_comparison.png",
    "confusion_matrices.png",
    "training_curves.png",
    "gradcam_samples.png",
    "dataset_distribution.png",
]


COMPRESSIBLE_MIME_PREFIXES = ("text/", "application/javascript", "application/json", "image/svg+xml")

_FAVICON_SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
    '<rect width="64" height="64" rx="16" fill="#2563eb"/>'
    '<text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" '
    'font-family="system-ui,-apple-system,sans-serif" font-size="28" font-weight="800" fill="#ffffff">RS</text>'
    "</svg>"
)


@lru_cache(maxsize=32)
def _build_sample_thumb(safe_name: str, mtime_ns: int) -> Tuple[bytes, str]:
    """Generate and cache a 96x96 WebP thumbnail from SAMPLES_DIR without touching inference sources."""
    _ = mtime_ns  # part of cache key if sample file updates
    sample_path = SAMPLES_DIR / safe_name
    with Image.open(sample_path) as im:
        thumb = im.convert("RGB")
        thumb.thumbnail((96, 96), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        try:
            thumb.save(buf, format="WEBP", quality=80, method=4)
            return buf.getvalue(), "image/webp"
        except Exception:
            buf = io.BytesIO()
            thumb.save(buf, format="JPEG", quality=82, optimize=True)
            return buf.getvalue(), "image/jpeg"


def create_app(models_dir: Path = MODELS_DIR) -> Flask:
    app = Flask(__name__)
    app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  # 10 MB upload cap

    engine = RoadSenseEngine(models_dir=models_dir)

    @app.after_request
    def optimize_response_headers(response: Response) -> Response:
        path = request.path
        if response.status_code == 200:
            if path.startswith("/assets/") or path.startswith("/api/sample-thumb/"):
                response.headers["Cache-Control"] = "public, max-age=31536000, immutable"
            elif path.startswith("/static/samples/") or path.startswith("/reports/"):
                response.headers["Cache-Control"] = "public, max-age=86400"
            elif path == "/":
                response.headers["Cache-Control"] = "no-cache"

            accept_enc = request.headers.get("Accept-Encoding", "")
            mimetype = (response.mimetype or "").lower()
            is_compressible = any(mimetype.startswith(p) for p in COMPRESSIBLE_MIME_PREFIXES)
            if (
                "gzip" in accept_enc
                and is_compressible
                and "Content-Encoding" not in response.headers
            ):
                response.direct_passthrough = False
                body = response.get_data()
                if len(body) >= 512:
                    compressed = gzip.compress(body, compresslevel=6)
                    if len(compressed) < len(body):
                        response.set_data(compressed)
                        response.headers["Content-Encoding"] = "gzip"
                        response.headers["Vary"] = "Accept-Encoding"
                        response.headers["Content-Length"] = str(len(compressed))
        return response

    @app.errorhandler(400)
    def handle_400(err):
        return jsonify({"error": f"Permintaan tidak valid: {err}"}), 400

    @app.errorhandler(404)
    def handle_404(err):
        if request.path.startswith("/api/"):
            return jsonify({"error": "Endpoint tidak ditemukan."}), 404
        return jsonify({"error": "Resource tidak ditemukan."}), 404

    @app.errorhandler(413)
    def handle_413(_err):
        return jsonify({"error": "Ukuran file terlalu besar (maksimal 10 MB)."}), 413

    @app.errorhandler(500)
    def handle_500(err):
        return jsonify({"error": f"Terjadi kesalahan internal server: {err}"}), 500

    @app.route("/", methods=["GET"])
    def index():
        dist_index = FRONTEND_DIST_DIR / "index.html"
        if dist_index.is_file():
            return send_from_directory(FRONTEND_DIST_DIR, "index.html")
        return render_template(
            "index.html",
            class_info=CLASS_INFO,
            class_names=CLASS_NAMES,
            model_registry=MODEL_REGISTRY,
        )

    @app.route("/favicon.ico", methods=["GET"])
    def favicon():
        png_icon = ROOT_DIR / "static" / "favicon.png"
        if png_icon.is_file():
            resp = send_from_directory(ROOT_DIR / "static", "favicon.png", mimetype="image/png")
            resp.headers["Cache-Control"] = "public, max-age=604800"
            return resp
        return Response(
            _FAVICON_SVG,
            mimetype="image/svg+xml",
            headers={"Cache-Control": "public, max-age=604800"},
        )

    @app.route("/assets/<path:filename>", methods=["GET"])
    def serve_frontend_assets(filename: str):
        assets_dir = FRONTEND_DIST_DIR / "assets"
        if not assets_dir.is_dir():
            return jsonify({"error": "Frontend assets belum dibangun."}), 404
        return send_from_directory(assets_dir, filename)

    @app.route("/api/meta", methods=["GET"])
    def api_meta():
        return jsonify(
            {
                "img_size": IMG_SIZE,
                "class_names": CLASS_NAMES,
                "class_info": CLASS_INFO,
                "model_registry": MODEL_REGISTRY,
            }
        )

    @app.route("/api/health", methods=["GET"])
    def api_health():
        status = engine.get_status()
        status["status"] = "ok"
        return jsonify(status)

    @app.route("/api/metrics", methods=["GET"])
    def api_metrics():
        metrics_file = REPORTS_DIR / "metrics_summary.json"
        charts = {
            name: f"/reports/{name}"
            for name in REPORT_CHARTS
            if (REPORTS_DIR / name).is_file()
        }
        if not metrics_file.is_file():
            return jsonify({"available": False, "charts": charts})

        try:
            data = json.loads(metrics_file.read_text(encoding="utf-8"))
            data["available"] = True
            data["charts"] = charts
            stats_file = REPORTS_DIR / "dataset_stats.json"
            if stats_file.is_file():
                try:
                    data["dataset_stats"] = json.loads(stats_file.read_text(encoding="utf-8"))
                except Exception:
                    pass
            return jsonify(data)
        except Exception as exc:
            return jsonify({"available": False, "charts": charts, "error": str(exc)})

    @app.route("/api/samples", methods=["GET"])
    def api_samples():
        samples: List[Dict[str, str]] = []
        if SAMPLES_DIR.is_dir():
            for path in sorted(SAMPLES_DIR.iterdir()):
                if not path.is_file() or path.suffix.lower() not in IMAGE_EXTENSIONS:
                    continue
                matched_class = next(
                    (c for c in CLASS_NAMES if c.lower() in path.stem.lower()),
                    None,
                )
                info = CLASS_INFO.get(matched_class or "", {})
                samples.append(
                    {
                        "filename": path.name,
                        "url": f"/static/samples/{path.name}",
                        "thumb_url": f"/api/sample-thumb/{path.name}?v={path.stat().st_mtime_ns}",
                        "class_name": matched_class or "unknown",
                        "code": info.get("code", "SAMPLE"),
                        "label": info.get("label_id", path.stem),
                    }
                )
        return jsonify({"samples": samples})

    @app.route("/api/sample-thumb/<path:filename>", methods=["GET"])
    def api_sample_thumb(filename: str):
        safe_name = Path(filename).name
        sample_path = SAMPLES_DIR / safe_name
        if not sample_path.is_file() or sample_path.suffix.lower() not in IMAGE_EXTENSIONS:
            return jsonify({"error": "Gambar sampel tidak ditemukan."}), 404
        try:
            stat = sample_path.stat()
            payload, mimetype = _build_sample_thumb(safe_name, stat.st_mtime_ns)
            return Response(payload, mimetype=mimetype)
        except (UnidentifiedImageError, OSError, ValueError):
            return send_from_directory(SAMPLES_DIR, safe_name)

    @app.route("/reports/<path:filename>", methods=["GET"])
    def serve_report_file(filename: str):
        safe_name = Path(filename).name
        target = REPORTS_DIR / safe_name
        if not target.is_file() or target.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
            return jsonify({"error": "File laporan tidak ditemukan."}), 404
        return send_from_directory(REPORTS_DIR, safe_name)

    @app.route("/api/predict", methods=["POST"])
    def api_predict():
        model_choice = (
            request.form.get("model")
            or (request.get_json(silent=True) or {}).get("model")
            or "compare"
        ).strip().lower()

        if model_choice not in {"compare", *MODEL_REGISTRY.keys()}:
            return jsonify({"error": f"Pilihan model tidak valid: '{model_choice}'."}), 400

        pil_image = None
        if "image" in request.files:
            uploaded = request.files["image"]
            if not uploaded or not uploaded.filename:
                return jsonify({"error": "File gambar kosong."}), 400
            raw_bytes = uploaded.read()
            if not raw_bytes:
                return jsonify({"error": "File gambar tidak berisi data."}), 400
            try:
                pil_image = Image.open(io.BytesIO(raw_bytes))
                pil_image.load()
                pil_image = pil_image.convert("RGB")
            except (UnidentifiedImageError, OSError, ValueError):
                return jsonify({"error": "File yang diunggah bukan gambar valid (JPG/PNG/WEBP)."}), 400
        else:
            sample_name = request.form.get("sample_name") or (
                (request.get_json(silent=True) or {}).get("sample_name")
            )
            if not sample_name:
                return jsonify({"error": "Unggah file gambar atau pilih gambar sampel terlebih dahulu."}), 400
            safe_sample = Path(str(sample_name)).name
            sample_path = SAMPLES_DIR / safe_sample
            if not sample_path.is_file() or sample_path.suffix.lower() not in IMAGE_EXTENSIONS:
                return jsonify({"error": "Gambar sampel tidak ditemukan."}), 404
            try:
                with Image.open(sample_path) as im:
                    pil_image = im.convert("RGB")
            except (UnidentifiedImageError, OSError, ValueError):
                return jsonify({"error": "Gagal membaca gambar sampel."}), 400

        requested_models = (
            list(MODEL_REGISTRY.keys()) if model_choice == "compare" else [model_choice]
        )

        results: Dict[str, Any] = {}
        warnings: List[str] = []

        for mname in requested_models:
            if not engine.is_available(mname):
                warnings.append(
                    f"Bobot {MODEL_REGISTRY[mname]['display_name']} ({MODEL_REGISTRY[mname]['filename']}) belum tersedia."
                )
                continue
            results[mname] = engine.predict(pil_image, mname)

        if not results:
            return (
                jsonify(
                    {
                        "error": (
                            "Bobot model belum tersedia di folder models/. "
                            "Jalankan notebooks/RoadSense_v3_TopEnd_Colab.ipynb di Google Colab, "
                            "lalu letakkan efficientnet_v2_s.pth, resnet50.pth, dan convnext_tiny.pth ke folder models/."
                        ),
                        "missing_weights": True,
                        "warnings": warnings,
                    }
                ),
                503,
            )

        return jsonify(
            {
                "mode": model_choice,
                "results": results,
                "ensemble": compute_ensemble(results),
                "warnings": warnings,
            }
        )

    return app


app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 7860))
    debug = os.environ.get("FLASK_DEBUG", "0") == "1"
    app.run(host="0.0.0.0", port=port, debug=debug)
