"""Model architectures, FP16 checkpoint I/O, and thread-safe inference engine."""

from __future__ import annotations

import threading
import time
from pathlib import Path
from typing import Any, Dict, List, Optional

import torch
import torch.nn as nn
from PIL import Image
from torchvision import models, transforms

from src.config import (
    CLASS_INFO,
    CLASS_NAMES,
    IMG_SIZE,
    IMAGENET_MEAN,
    IMAGENET_STD,
    MODEL_REGISTRY,
    MODELS_DIR,
)
from src.gradcam import GradCAM, apply_colormap, blend_heatmap, pil_to_base64_png


def get_inference_transform(img_size: int = IMG_SIZE) -> transforms.Compose:
    """Return standard ImageNet preprocessing pipeline for img_size RGB input."""
    return transforms.Compose(
        [
            transforms.Resize((img_size, img_size)),
            transforms.ToTensor(),
            transforms.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD),
        ]
    )


def build_model(
    model_name: str,
    num_classes: int = len(CLASS_NAMES),
    pretrained: bool = False,
) -> nn.Module:
    """Instantiate EfficientNetV2-S, ResNet50, or ConvNeXt-Tiny with a custom classification head."""
    if model_name == "efficientnet_v2_s":
        weights = models.EfficientNet_V2_S_Weights.DEFAULT if pretrained else None
        model = models.efficientnet_v2_s(weights=weights)
        in_features = model.classifier[1].in_features
        model.classifier = nn.Sequential(
            nn.Dropout(p=0.3, inplace=True),
            nn.Linear(in_features, num_classes),
        )
        return model

    if model_name == "resnet50":
        weights = models.ResNet50_Weights.DEFAULT if pretrained else None
        model = models.resnet50(weights=weights)
        in_features = model.fc.in_features
        model.fc = nn.Sequential(
            nn.Dropout(p=0.3),
            nn.Linear(in_features, num_classes),
        )
        return model

    if model_name == "convnext_tiny":
        weights = models.ConvNeXt_Tiny_Weights.DEFAULT if pretrained else None
        model = models.convnext_tiny(weights=weights)
        in_features = model.classifier[2].in_features
        model.classifier[2] = nn.Sequential(
            nn.Dropout(p=0.3),
            nn.Linear(in_features, num_classes),
        )
        return model

    raise ValueError(f"Unknown model name: {model_name}. Expected one of {list(MODEL_REGISTRY.keys())}.")


def get_gradcam_target_layer(model: nn.Module, model_name: str) -> nn.Module:
    """Return the final convolutional block used for Grad-CAM."""
    if model_name == "efficientnet_v2_s":
        return model.features[-1]
    if model_name == "resnet50":
        return model.layer4[-1]
    if model_name == "convnext_tiny":
        return model.features[-1]
    raise ValueError(f"Unknown model name for Grad-CAM: {model_name}")


def save_checkpoint_fp16(
    model: nn.Module,
    path: Path | str,
    class_names: Optional[List[str]] = None,
    metadata: Optional[Dict[str, Any]] = None,
) -> Path:
    """Export model weights cast to FP16 on CPU so checkpoints stay compact (<50 MB)."""
    out_path = Path(path)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    fp16_state = {
        k: (v.detach().half().cpu() if v.is_floating_point() else v.detach().cpu())
        for k, v in model.state_dict().items()
    }
    payload: Dict[str, Any] = {
        "state_dict": fp16_state,
        "class_names": class_names or CLASS_NAMES,
        "img_size": IMG_SIZE,
        "dtype": "float16",
        "metadata": metadata or {},
    }
    torch.save(payload, out_path)
    return out_path


def load_checkpoint(
    model_name: str,
    path: Path | str,
    device: torch.device,
) -> tuple[nn.Module, List[str], Dict[str, Any], int]:
    """Load an FP16 or FP32 checkpoint onto the target device in FP32 eval mode."""
    ckpt_path = Path(path)
    try:
        checkpoint = torch.load(ckpt_path, map_location="cpu", weights_only=True)
    except Exception:
        checkpoint = torch.load(ckpt_path, map_location="cpu", weights_only=False)

    if isinstance(checkpoint, dict) and "state_dict" in checkpoint:
        raw_state = checkpoint["state_dict"]
        class_names = list(checkpoint.get("class_names", CLASS_NAMES))
        metadata = dict(checkpoint.get("metadata", {}))
        img_size = int(checkpoint.get("img_size", IMG_SIZE))
    else:
        raw_state = checkpoint
        class_names = list(CLASS_NAMES)
        metadata = {}
        img_size = IMG_SIZE

    model = build_model(model_name, num_classes=len(class_names), pretrained=False)
    fp32_state = {
        k: (v.float() if v.is_floating_point() else v)
        for k, v in raw_state.items()
    }
    model.load_state_dict(fp32_state, strict=True)
    model.to(device)
    model.eval()
    return model, class_names, metadata, img_size


class RoadSenseEngine:
    """Manages loaded models and runs thread-safe predictions with Grad-CAM."""

    def __init__(self, models_dir: Path = MODELS_DIR) -> None:
        self.models_dir = Path(models_dir)
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self._lock = threading.Lock()
        self._models: Dict[str, nn.Module] = {}
        self._class_names: Dict[str, List[str]] = {}
        self._metadata: Dict[str, Dict[str, Any]] = {}
        self._img_sizes: Dict[str, int] = {}
        self._transforms: Dict[int, transforms.Compose] = {}
        self.reload_models()

    def reload_models(self) -> None:
        """Scan models_dir and load any available checkpoints."""
        with self._lock:
            self._models.clear()
            self._class_names.clear()
            self._metadata.clear()
            self._img_sizes.clear()
            for model_name, cfg in MODEL_REGISTRY.items():
                ckpt_path = self.models_dir / cfg["filename"]
                if ckpt_path.is_file() and ckpt_path.stat().st_size > 0:
                    try:
                        model, class_names, metadata, img_size = load_checkpoint(
                            model_name, ckpt_path, self.device
                        )
                        self._models[model_name] = model
                        self._class_names[model_name] = class_names
                        self._metadata[model_name] = metadata
                        self._img_sizes[model_name] = img_size
                        if img_size not in self._transforms:
                            self._transforms[img_size] = get_inference_transform(img_size)
                    except Exception as exc:
                        print(f"[RoadSenseEngine] Failed to load {ckpt_path}: {exc}")

    def is_available(self, model_name: str) -> bool:
        return model_name in self._models

    def get_status(self) -> Dict[str, Any]:
        """Return runtime status for /api/health."""
        return {
            "device": str(self.device),
            "models": {
                name: {
                    "display_name": cfg["display_name"],
                    "loaded": name in self._models,
                    "filename": cfg["filename"],
                    "metadata": self._metadata.get(name, {}),
                }
                for name, cfg in MODEL_REGISTRY.items()
            },
            "any_loaded": len(self._models) > 0,
            "classes": CLASS_NAMES,
        }

    def predict(self, pil_image: Image.Image, model_name: str) -> Dict[str, Any]:
        """Run inference and Grad-CAM for a single model."""
        if model_name not in MODEL_REGISTRY:
            raise ValueError(f"Model '{model_name}' tidak dikenal.")
        if model_name not in self._models:
            raise FileNotFoundError(
                f"Bobot model '{MODEL_REGISTRY[model_name]['filename']}' belum ditemukan di folder models/."
            )

        rgb_img = pil_image.convert("RGB")
        img_size = self._img_sizes.get(model_name, IMG_SIZE)
        transform = self._transforms.get(img_size) or get_inference_transform(img_size)
        display_original = rgb_img.resize((img_size, img_size), Image.Resampling.BILINEAR)
        tensor = transform(rgb_img).unsqueeze(0).to(self.device)

        with self._lock:
            model = self._models[model_name]
            class_names = self._class_names[model_name]
            target_layer = get_gradcam_target_layer(model, model_name)
            gradcam = GradCAM(model, target_layer)

            t0 = time.perf_counter()
            cam_2d, logits_orig = gradcam.generate(tensor)
            with torch.no_grad():
                logits_flip = model(torch.flip(tensor, dims=[3]))
            probs_tensor = 0.5 * (
                torch.softmax(logits_orig[0], dim=0) + torch.softmax(logits_flip[0], dim=0)
            )
            elapsed_ms = (time.perf_counter() - t0) * 1000.0

        probs = probs_tensor.cpu().tolist()
        pred_idx = int(max(range(len(probs)), key=lambda i: probs[i]))
        pred_class = class_names[pred_idx]
        info = CLASS_INFO.get(
            pred_class,
            {
                "code": pred_class,
                "label_id": pred_class,
                "label_en": pred_class,
                "severity": "Sedang",
                "severity_level": "medium",
                "color": "#f59e0b",
                "description": "",
                "recommendation": "",
            },
        )

        heatmap_img = apply_colormap(cam_2d, target_size=img_size)
        overlay_img = blend_heatmap(display_original, heatmap_img, alpha=0.45)

        probabilities = [
            {
                "class_name": cname,
                "code": CLASS_INFO.get(cname, {}).get("code", cname),
                "label_id": CLASS_INFO.get(cname, {}).get("label_id", cname),
                "probability": round(float(probs[i]), 6),
                "percent": round(float(probs[i]) * 100.0, 2),
                "color": CLASS_INFO.get(cname, {}).get("color", "#f59e0b"),
            }
            for i, cname in enumerate(class_names)
        ]
        probabilities.sort(key=lambda item: item["probability"], reverse=True)

        return {
            "model_name": model_name,
            "display_name": MODEL_REGISTRY[model_name]["display_name"],
            "predicted_class": pred_class,
            "code": info["code"],
            "label_id": info["label_id"],
            "label_en": info["label_en"],
            "confidence": round(float(probs[pred_idx]) * 100.0, 2),
            "severity": info["severity"],
            "severity_level": info["severity_level"],
            "color": info["color"],
            "description": info["description"],
            "recommendation": info["recommendation"],
            "inference_ms": round(elapsed_ms, 1),
            "probabilities": probabilities,
            "images": {
                "original": pil_to_base64_png(display_original),
                "heatmap": pil_to_base64_png(heatmap_img),
                "overlay": pil_to_base64_png(overlay_img),
            },
        }


def compute_ensemble(results: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """Combine probabilities across all active models via soft voting."""
    if len(results) < 2:
        return None

    prob_maps = [
        {item["class_name"]: float(item["probability"]) for item in res["probabilities"]}
        for res in results.values()
    ]
    n_models = len(prob_maps)

    combined = []
    for cname in CLASS_NAMES:
        avg_prob = sum(pm.get(cname, 0.0) for pm in prob_maps) / n_models
        info = CLASS_INFO.get(cname, {})
        combined.append(
            {
                "class_name": cname,
                "code": info.get("code", cname),
                "label_id": info.get("label_id", cname),
                "probability": round(avg_prob, 6),
                "percent": round(avg_prob * 100.0, 2),
                "color": info.get("color", "#f59e0b"),
            }
        )
    combined.sort(key=lambda item: item["probability"], reverse=True)
    top = combined[0]
    top_info = CLASS_INFO.get(top["class_name"], {})

    return {
        "predicted_class": top["class_name"],
        "code": top["code"],
        "label_id": top["label_id"],
        "label_en": top_info.get("label_en", top["class_name"]),
        "confidence": top["percent"],
        "severity": top_info.get("severity", "Sedang"),
        "severity_level": top_info.get("severity_level", "medium"),
        "num_models": n_models,
        "agreement": len({res["predicted_class"] for res in results.values()}) == 1,
        "probabilities": combined,
    }
