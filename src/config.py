"""Central configuration for RoadSense road damage classification."""

from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
MODELS_DIR = BASE_DIR / "models"
REPORTS_DIR = BASE_DIR / "reports"
SAMPLES_DIR = BASE_DIR / "static" / "samples"

IMG_SIZE = 320
IMAGENET_MEAN = (0.485, 0.456, 0.406)
IMAGENET_STD = (0.229, 0.224, 0.225)

# Ordered target classes
CLASS_NAMES = [
    "D00_longitudinal_crack",
    "D10_transverse_crack",
    "D20_alligator_crack",
    "D40_pothole",
    "Normal",
]

# Mapping from Hugging Face dronefreak/RDD2022 category strings to target classes
CATEGORY_MAP = {
    "longitudinal_crack": "D00_longitudinal_crack",
    "transverse_crack": "D10_transverse_crack",
    "alligator_crack": "D20_alligator_crack",
    "pothole": "D40_pothole",
}

CLASS_INFO = {
    "D00_longitudinal_crack": {
        "code": "D00",
        "label_id": "Retak Memanjang",
        "label_en": "Longitudinal Crack",
        "severity": "Sedang",
        "severity_level": "medium",
        "color": "#f59e0b",
        "description": (
            "Retakan memanjang yang sejajar dengan arah sumbu jalan atau jalur roda kendaraan. "
            "Umumnya dipicu oleh beban lalu lintas berulang, sambungan perkerasan yang lemah, "
            "atau penyusutan aspal."
        ),
        "recommendation": (
            "Lakukan pembersihan celah dan penutupan retak (crack sealing / joint sealing) dengan "
            "aspal emulsi atau sealant elastomerik agar air tidak meresap ke lapis pondasi."
        ),
    },
    "D10_transverse_crack": {
        "code": "D10",
        "label_id": "Retak Melintang",
        "label_en": "Transverse Crack",
        "severity": "Sedang",
        "severity_level": "medium",
        "color": "#f59e0b",
        "description": (
            "Retakan yang membentang tegak lurus terhadap arah sumbu jalan. "
            "Sering disebabkan oleh siklus suhu (thermal shrinkage), penuaan aspal, "
            "atau retak refleksi dari lapisan di bawahnya."
        ),
        "recommendation": (
            "Terapkan crack filling/sealing pada celah retakan sebelum berkembang menjadi "
            "spalling atau kerusakan tepi akibat beban roda kendaraan berat."
        ),
    },
    "D20_alligator_crack": {
        "code": "D20",
        "label_id": "Retak Buaya",
        "label_en": "Alligator Crack",
        "severity": "Tinggi",
        "severity_level": "high",
        "color": "#f97316",
        "description": (
            "Jaringan retak saling terhubung membentuk pola menyerupai kulit buaya. "
            "Menandakan kelelahan struktural (fatigue failure) pada lapis permukaan atau "
            "melemahnya daya dukung lapis pondasi akibat infiltrasi air."
        ),
        "recommendation": (
            "Segera lakukan perbaikan struktural melalui penambalan dalam (deep patching / "
            "mill and fill) atau pelapisan ulang (overlay) serta perbaikan drainase sekitar."
        ),
    },
    "D40_pothole": {
        "code": "D40",
        "label_id": "Lubang Jalan",
        "label_en": "Pothole",
        "severity": "Kritis",
        "severity_level": "critical",
        "color": "#ef4444",
        "description": (
            "Cekungan atau lubang terbuka pada permukaan perkerasan jalan akibat lepasnya "
            "material aspal dan agregat. Membahayakan keselamatan pengendara secara langsung "
            "dan cepat melebar saat tergenang air."
        ),
        "recommendation": (
            "Prioritas perbaikan darurat: bersihkan lubang dari air/puing, potong tepi lubang "
            "berbentuk persegi, beri tack coat, lalu padatkan campuran aspal panas/dingin (patching)."
        ),
    },
    "Normal": {
        "code": "Normal",
        "label_id": "Jalan Baik",
        "label_en": "Normal Pavement",
        "severity": "Aman",
        "severity_level": "safe",
        "color": "#10b981",
        "description": (
            "Permukaan perkerasan jalan tampak utuh tanpa indikasi retak struktural "
            "maupun lubang terbuka yang signifikan pada area pengamatan."
        ),
        "recommendation": (
            "Kondisi perkerasan baik. Lanjutkan pemantauan berkala dan pemeliharaan rutin "
            "seperti pembersihan drainase dan marka jalan."
        ),
    },
}

MODEL_REGISTRY = {
    "efficientnet_v2_s": {
        "display_name": "EfficientNetV2-S",
        "filename": "efficientnet_v2_s.pth",
        "description": "Arsitektur CNN modern berbasis Fused-MBConv & compound scaling untuk akurasi tinggi dan training cepat.",
    },
    "resnet50": {
        "display_name": "ResNet50",
        "filename": "resnet50.pth",
        "description": "Arsitektur deep residual network 50-layer dengan skip connections untuk fitur mendalam.",
    },
    "convnext_tiny": {
        "display_name": "ConvNeXt-Tiny",
        "filename": "convnext_tiny.pth",
        "description": "Arsitektur CNN modern dengan depthwise 7x7 convolutions dan LayerNorm untuk tekstur permukaan jalan.",
    },
}
