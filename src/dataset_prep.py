"""Convert Hugging Face dronefreak/RDD2022 detection splits into cropped classification folders.

Preserves original train / validation / test image-level splits (zero cross-split leakage)
and uses per-class reservoir sampling over the stream so all 6 countries are represented evenly.
"""

from __future__ import annotations

import argparse
import io
import json
import random
from collections import defaultdict
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from PIL import Image

from src.config import CATEGORY_MAP, CLASS_NAMES

HF_DATASET_ID = "dronefreak/RDD2022"
SPLIT_MAP = {
    "train": "train",
    "validation": "val",
    "test": "test",
}


def clamp_square_crop(
    img_w: int,
    img_h: int,
    cx: float,
    cy: float,
    side: float,
) -> Optional[Tuple[int, int, int, int]]:
    """Compute an image-bounded square-ish crop box centered around (cx, cy)."""
    side = max(16.0, min(float(side), float(min(img_w, img_h))))
    half = side / 2.0

    x1 = cx - half
    y1 = cy - half
    x2 = cx + half
    y2 = cy + half

    if x1 < 0:
        x2 = min(float(img_w), x2 - x1)
        x1 = 0.0
    if y1 < 0:
        y2 = min(float(img_h), y2 - y1)
        y1 = 0.0
    if x2 > img_w:
        x1 = max(0.0, x1 - (x2 - img_w))
        x2 = float(img_w)
    if y2 > img_h:
        y1 = max(0.0, y1 - (y2 - img_h))
        y2 = float(img_h)

    ix1, iy1, ix2, iy2 = int(round(x1)), int(round(y1)), int(round(x2)), int(round(y2))
    if ix2 - ix1 < 16 or iy2 - iy1 < 16:
        return None
    return (ix1, iy1, ix2, iy2)


def crop_damage_box(
    image: Image.Image,
    bbox_coco: List[float],
    min_box_size: int = 48,
    context_scale: float = 1.25,
    max_crop_px: int = 384,
) -> Optional[Image.Image]:
    """Crop a COCO [x, y, w, h] damage bounding box with context padding."""
    if len(bbox_coco) != 4:
        return None
    x, y, w, h = [float(v) for v in bbox_coco]
    if w < min_box_size or h < min_box_size or (w * h) < (min_box_size * min_box_size):
        return None

    img_w, img_h = image.size
    cx = x + w / 2.0
    cy = y + h / 2.0
    side = max(w, h) * context_scale
    box = clamp_square_crop(img_w, img_h, cx, cy, side)
    if box is None:
        return None

    crop = image.crop(box).convert("RGB")
    if max(crop.size) > max_crop_px:
        crop.thumbnail((max_crop_px, max_crop_px), Image.Resampling.BILINEAR)
    return crop


def crop_normal_road(
    image: Image.Image,
    subset_name: str = "",
    max_crop_px: int = 384,
) -> Optional[Image.Image]:
    """Extract a representative road-surface crop from a damage-free frame."""
    img_w, img_h = image.size
    if min(img_w, img_h) < 128:
        return None

    is_drone = "drone" in (subset_name or "").lower()
    cx = img_w * 0.50
    cy = img_h * (0.50 if is_drone else 0.72)
    side = min(img_w, img_h) * (0.50 if is_drone else 0.45)

    box = clamp_square_crop(img_w, img_h, cx, cy, side)
    if box is None:
        return None

    crop = image.crop(box).convert("RGB")
    if max(crop.size) > max_crop_px:
        crop.thumbnail((max_crop_px, max_crop_px), Image.Resampling.BILINEAR)
    return crop


def _encode_jpeg_bytes(image: Image.Image, quality: int = 92) -> bytes:
    buf = io.BytesIO()
    image.save(buf, format="JPEG", quality=quality, optimize=True)
    return buf.getvalue()


def _reservoir_insert(
    reservoir: List[Tuple[str, bytes]],
    seen_count: int,
    max_items: int,
    item: Tuple[str, bytes],
    rng: random.Random,
) -> None:
    """Standard Algorithm R reservoir sampling for uniform stream selection."""
    if max_items <= 0:
        return
    if len(reservoir) < max_items:
        reservoir.append(item)
    else:
        idx = rng.randint(0, seen_count - 1)
        if idx < max_items:
            reservoir[idx] = item


def prepare_rdd2022_classification(
    output_dir: Path | str,
    samples_dir: Optional[Path | str] = None,
    max_per_class: Optional[Dict[str, int]] = None,
    min_box_size: int = 48,
    seed: int = 42,
    samples_per_class: int = 2,
) -> Dict[str, Any]:
    """Stream dronefreak/RDD2022, crop boxes into classification folders, and return stats."""
    from datasets import load_dataset  # Lazy import so web runtime stays independent

    caps = max_per_class or {"train": 2500, "val": 500, "test": 500}
    out_root = Path(output_dir)
    out_root.mkdir(parents=True, exist_ok=True)
    rng = random.Random(seed)

    stats: Dict[str, Any] = {
        "source": f"https://huggingface.co/datasets/{HF_DATASET_ID}",
        "min_box_size": min_box_size,
        "splits": {},
        "total_saved": 0,
    }

    for hf_split, local_split in SPLIT_MAP.items():
        cap = int(caps[local_split])
        reservoirs: Dict[str, List[Tuple[str, bytes]]] = {c: [] for c in CLASS_NAMES}
        seen_counts: Dict[str, int] = {c: 0 for c in CLASS_NAMES}
        country_counts: Dict[str, int] = defaultdict(int)
        scanned_images = 0

        print(f"[dataset_prep] Streaming split '{hf_split}' -> '{local_split}' (cap={cap}/class)...")
        stream = load_dataset(HF_DATASET_ID, split=hf_split, streaming=True)

        for row in stream:
            scanned_images += 1
            img = row.get("image")
            if img is None:
                continue
            if not isinstance(img, Image.Image):
                continue

            file_stem = Path(str(row.get("file_name", f"img_{scanned_images}"))).stem
            country = str(row.get("country", "unknown"))
            subset = str(row.get("subset", ""))
            objects = row.get("objects") or {}
            bboxes = objects.get("bbox") or []
            categories = objects.get("category") or []

            if len(bboxes) == 0:
                crop = crop_normal_road(img, subset_name=subset)
                if crop is not None:
                    cname = "Normal"
                    seen_counts[cname] += 1
                    _reservoir_insert(
                        reservoirs[cname],
                        seen_counts[cname],
                        cap,
                        (f"{file_stem}_normal.jpg", _encode_jpeg_bytes(crop)),
                        rng,
                    )
                    country_counts[country] += 1
                continue

            for box_idx, (bbox, cat) in enumerate(zip(bboxes, categories)):
                cname = CATEGORY_MAP.get(str(cat))
                if cname is None:
                    continue
                crop = crop_damage_box(img, bbox, min_box_size=min_box_size)
                if crop is None:
                    continue
                seen_counts[cname] += 1
                _reservoir_insert(
                    reservoirs[cname],
                    seen_counts[cname],
                    cap,
                    (f"{file_stem}_b{box_idx}.jpg", _encode_jpeg_bytes(crop)),
                    rng,
                )
                country_counts[country] += 1

            if scanned_images % 5000 == 0:
                print(
                    f"  scanned {scanned_images} frames | seen={dict(seen_counts)}"
                )

        split_saved = {}
        for cname in CLASS_NAMES:
            class_dir = out_root / local_split / cname
            class_dir.mkdir(parents=True, exist_ok=True)
            items = reservoirs[cname]
            for filename, jpg_bytes in items:
                (class_dir / filename).write_bytes(jpg_bytes)
            split_saved[cname] = len(items)
            stats["total_saved"] += len(items)

            if local_split == "test" and samples_dir is not None:
                s_dir = Path(samples_dir)
                s_dir.mkdir(parents=True, exist_ok=True)
                for s_idx, (_fname, jpg_bytes) in enumerate(items[:samples_per_class], start=1):
                    sample_name = f"sample_{cname}_{s_idx}.jpg"
                    (s_dir / sample_name).write_bytes(jpg_bytes)

        stats["splits"][local_split] = {
            "scanned_frames": scanned_images,
            "eligible_crops_seen": seen_counts,
            "saved_crops": split_saved,
            "total_saved": sum(split_saved.values()),
            "countries_seen": dict(country_counts),
        }
        print(
            f"[dataset_prep] Finished '{local_split}': saved {sum(split_saved.values())} crops -> {split_saved}"
        )

    manifest_path = out_root / "dataset_stats.json"
    manifest_path.write_text(json.dumps(stats, indent=2), encoding="utf-8")
    return stats


def main() -> None:
    parser = argparse.ArgumentParser(description="Prepare cropped RDD2022 classification dataset.")
    parser.add_argument("--output-dir", type=Path, default=Path("data/rdd2022_cls"))
    parser.add_argument("--samples-dir", type=Path, default=Path("static/samples"))
    parser.add_argument("--max-train", type=int, default=2500)
    parser.add_argument("--max-val", type=int, default=500)
    parser.add_argument("--max-test", type=int, default=500)
    parser.add_argument("--min-box-size", type=int, default=48)
    parser.add_argument("--seed", type=int, default=42)
    args = parser.parse_args()

    prepare_rdd2022_classification(
        output_dir=args.output_dir,
        samples_dir=args.samples_dir,
        max_per_class={"train": args.max_train, "val": args.max_val, "test": args.max_test},
        min_box_size=args.min_box_size,
        seed=args.seed,
    )


if __name__ == "__main__":
    main()
