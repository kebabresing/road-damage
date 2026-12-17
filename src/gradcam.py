"""Pure PyTorch + NumPy + Pillow Grad-CAM implementation (no OpenCV dependency)."""

from __future__ import annotations

import base64
import io
from typing import Optional, Tuple

import numpy as np
import torch
import torch.nn as nn
from PIL import Image

from src.config import IMG_SIZE


def _build_jet_lut() -> np.ndarray:
    """Build a smooth 256x3 uint8 colormap LUT (deep blue -> cyan -> yellow -> red)."""
    stops = np.array(
        [
            [0.00, 12, 24, 120],
            [0.25, 0, 130, 255],
            [0.50, 16, 225, 180],
            [0.75, 250, 200, 20],
            [1.00, 235, 30, 20],
        ],
        dtype=np.float32,
    )
    x = np.linspace(0.0, 1.0, 256, dtype=np.float32)
    lut = np.zeros((256, 3), dtype=np.uint8)
    for ch in range(3):
        lut[:, ch] = np.clip(np.interp(x, stops[:, 0], stops[:, ch + 1]), 0, 255).astype(np.uint8)
    return lut


_COLORMAP_LUT = _build_jet_lut()


def apply_colormap(cam_2d: np.ndarray, target_size: int = IMG_SIZE) -> Image.Image:
    """Resize a 2D [0, 1] CAM map smoothly and map it to an RGB PIL heatmap."""
    cam_clean = np.nan_to_num(cam_2d.astype(np.float32), nan=0.0, posinf=1.0, neginf=0.0)
    cam_clean = np.clip(cam_clean, 0.0, 1.0)

    cam_pil = Image.fromarray((cam_clean * 255.0).astype(np.uint8), mode="L")
    cam_resized = cam_pil.resize((target_size, target_size), Image.Resampling.BICUBIC)
    indices = np.asarray(cam_resized, dtype=np.uint8)
    rgb = _COLORMAP_LUT[indices]
    return Image.fromarray(rgb, mode="RGB")


def blend_heatmap(
    original_img: Image.Image,
    heatmap_img: Image.Image,
    alpha: float = 0.45,
) -> Image.Image:
    """Blend RGB original image with RGB Grad-CAM heatmap."""
    base = original_img.convert("RGB").resize(heatmap_img.size, Image.Resampling.BILINEAR)
    heat = heatmap_img.convert("RGB")
    alpha = float(np.clip(alpha, 0.0, 1.0))
    return Image.blend(base, heat, alpha)


def pil_to_base64_png(img: Image.Image) -> str:
    """Encode a PIL image as a base64 PNG data URI string."""
    buf = io.BytesIO()
    img.save(buf, format="PNG", optimize=True)
    encoded = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/png;base64,{encoded}"


class GradCAM:
    """Grad-CAM extractor using forward and backward PyTorch hooks."""

    def __init__(self, model: nn.Module, target_layer: nn.Module) -> None:
        self.model = model
        self.target_layer = target_layer

    def generate(
        self,
        input_tensor: torch.Tensor,
        class_idx: Optional[int] = None,
    ) -> Tuple[np.ndarray, torch.Tensor]:
        """Compute normalized [0, 1] Grad-CAM map and raw logits for a 1xCxHxW tensor."""
        activations: Optional[torch.Tensor] = None
        gradients: Optional[torch.Tensor] = None

        def forward_hook(_module, _inputs, output):
            nonlocal activations
            activations = output.detach()

        def backward_hook(_module, _grad_input, grad_output):
            nonlocal gradients
            if grad_output and grad_output[0] is not None:
                gradients = grad_output[0].detach()

        fwd_handle = self.target_layer.register_forward_hook(forward_hook)
        bwd_handle = self.target_layer.register_full_backward_hook(backward_hook)

        try:
            with torch.enable_grad():
                self.model.zero_grad(set_to_none=True)
                x = input_tensor.detach().clone().requires_grad_(True)
                logits = self.model(x)

                if class_idx is None:
                    class_idx = int(logits.argmax(dim=1).item())

                score = logits[0, class_idx]
                score.backward()

                if activations is None or gradients is None:
                    raise RuntimeError("Grad-CAM hooks failed to capture activations or gradients.")

                # Global average pooling of gradients over spatial dimensions (H, W)
                weights = gradients.mean(dim=(2, 3), keepdim=True)
                cam = (weights * activations).sum(dim=1, keepdim=False)[0]
                cam = torch.relu(cam)

                cam_np = cam.cpu().numpy().astype(np.float32)
                max_val = float(cam_np.max())
                min_val = float(cam_np.min())
                if max_val - min_val > 1e-8:
                    cam_np = (cam_np - min_val) / (max_val - min_val)
                else:
                    cam_np = np.zeros_like(cam_np, dtype=np.float32)

                return cam_np, logits.detach()
        finally:
            fwd_handle.remove()
            bwd_handle.remove()
            self.model.zero_grad(set_to_none=True)
