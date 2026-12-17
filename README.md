# RoadSense: Klasifikasi Jenis Kerusakan Jalan Berbasis Web Menggunakan EfficientNetV2-S, ResNet50, dan ConvNeXt-Tiny dengan Explainable AI (Grad-CAM) untuk Inspeksi dan Prioritas Perbaikan Infrastruktur Jalan

**Live Demo Dashboard:** [https://azamriardani--roadsense-web.us-east.modal.run](https://azamriardani--roadsense-web.us-east.modal.run)

---

## 1. Project Description

### Latar Belakang & Tujuan
Kerusakan perkerasan jalan seperti retak memanjang, retak melintang, retak buaya, dan lubang jalan (*pothole*) berdampak langsung pada keselamatan berkendara serta biaya pemeliharaan infrastruktur transportasi. Inspeksi jalan secara manual memakan waktu dan rentan subjektivitas.

**RoadSense** dibangun sebagai aplikasi web AI untuk membantu klasifikasi jenis kerusakan permukaan jalan secara otomatis pada resolusi `320×320` dari citra *street-level*, membandingkan performa tiga arsitektur Deep Learning (**EfficientNetV2-S**, **ResNet50**, dan **ConvNeXt-Tiny**) dengan **Test-Time Augmentation (TTA)** dan **3-Model Soft-Voting Ensemble**, serta menyajikan transparansi prediksi melalui **Grad-CAM (Gradient-weighted Class Activation Mapping)** dan rekomendasi penanganan teknis.

### Dataset & Sumber
- **Dataset Utama:** **RDD2022** (*Road Damage Dataset 2022*) — repositori Kaggle [`aliabdelmenam/rdd-2022`](https://www.kaggle.com/datasets/aliabdelmenam/rdd-2022) (`RDD_SPLIT`, turunan resmi dari rilis CRDDC'2022 oleh Arya et al., Universitas Tokyo), disaring khusus citra *street-level* (mengecualikan foto udara drone).
- **Dataset Pengayaan Lubang Jalan:** [`atulyakumar98/pothole-detection-dataset`](https://www.kaggle.com/datasets/atulyakumar98/pothole-detection-dataset) (split deterministik 70/15/15 ke `D40_pothole` dan `Normal`) untuk memperkuat deteksi lubang jalan nyata termasuk lubang tergenang air.
- **Konversi Deteksi ke Klasifikasi (5 Kelas):**
  - `D00_longitudinal_crack` — Retak Memanjang
  - `D10_transverse_crack` — Retak Melintang
  - `D20_alligator_crack` — Retak Buaya
  - `D40_pothole` — Lubang Jalan
  - `Normal` — Jalan Baik (diambil dari area jalan pada frame tanpa anotasi kerusakan)
- **Pencegahan Data Leakage:** Pembagian `train / validation / test` (70% / 15% / 15%) dipertahankan ketat di **level foto asli** sebelum pemotongan *bounding box* (`>= 48x48 px` dengan 40% padding konteks dan pengacakan deterministik per split hingga 4.000 crop/kelas pada `train` dan 750 crop/kelas pada `val`/`test`).

---

## 2. Installation Steps

### A. Menjalankan Secara Lokal (Web App)

1. **Clone repositori & masuk ke folder proyek:**
   ```bash
   git clone https://github.com/kebabresing/road-damage.git
   cd road-damage
   ```
2. **Buat virtual environment & install dependensi:**
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .venv\Scripts\Activate.ps1
   # Linux/macOS:
   # source .venv/bin/activate

   pip install -r requirements.txt
   ```
3. **Pastikan bobot model & laporan hasil training sudah ada:**
   - Bobot `efficientnet_v2_s.pth`, `resnet50.pth`, dan `convnext_tiny.pth` berada di folder `models/`.
   - File evaluasi `metrics_summary.json`, `dataset_stats.json`, serta grafik `.png` berada di folder `reports/`, dan sampel citra di `static/samples/`.
   - Frontend React (`frontend/dist/`) sudah ter-build siap pakai. *(Opsional jika ingin mengubah UI: `cd frontend && npm install && npm run build`.)*
4. **Jalankan server Flask:**
   ```bash
   python app.py
   ```
   Buka browser ke `http://127.0.0.1:7860`.

### B. Training Ulang di Google Colab

1. Unggah `notebooks/RoadSense_v3_TopEnd_Colab.ipynb` ke **Google Colab** dengan runtime **GPU** (T4 / L4 / A100 / H100).
2. Jalankan seluruh sel dari atas ke bawah (tidak memerlukan API key Kaggle karena dataset diunduh langsung melalui `kagglehub`).
3. Unduh `roadsense_artifacts.zip` di akhir notebook, lalu ekstrak ke root direktori proyek ini.

### C. Deploy ke Modal (Serverless Cloud)

1. Install Modal CLI & login akun Modal:
   ```bash
   pip install modal
   modal setup
   ```
2. Deploy aplikasi Flask + PyTorch menggunakan `modal_app.py`:
   ```bash
   modal deploy modal_app.py
   ```
   *(Container berjalan otomatis pada 2 vCPU / 4 GB RAM dengan scale-to-zero saat idle. `Dockerfile` juga tersedia untuk deployment berbasis container lainnya.)*

---

## 3. Model Description

Proyek ini membandingkan tiga model Convolutional Neural Network (CNN) pada resolusi **320×320** dengan pendekatan *2-phase transfer learning* (4 epoch warmup kepala klasifikasi, diikuti hingga 20 epoch *full fine-tuning* menggunakan `AdamW`, *differential learning rate*, `CosineAnnealingLR`, *gradient clipping*, *label smoothing* `0.05`, dan *inverse-frequency class weights*):

1. **EfficientNetV2-S**
   - Menggunakan *Fused-MBConv* dan *compound scaling* untuk akurasi tinggi dan kecepatan training optimal.
   - Kepala klasifikasi diganti menjadi `Dropout(0.3) -> Linear(1280, 5)`.
   - Bobot diekspor dalam presisi **FP16** (~39 MB).
2. **ResNet50**
   - Arsitektur residual 50-lapis dengan *skip connections* untuk menangkap fitur retakan yang kompleks.
   - Kepala klasifikasi diganti menjadi `Dropout(0.3) -> Linear(2048, 5)`.
   - Bobot diekspor dalam presisi **FP16** (~45 MB) dan dikembalikan ke FP32 saat inferensi.
3. **ConvNeXt-Tiny**
   - Arsitektur CNN modern (depthwise *7×7 convolutions*, inverted bottleneck, *LayerNorm*) yang kuat menangkap tekstur halus retak aspal dan tepi lubang.
   - Bagian linear akhir pada kepala klasifikasi (`classifier[2]`) diganti menjadi `Dropout(0.3) -> Linear(768, 5)` dengan mempertahankan `LayerNorm2d` dan `Flatten`.
   - Bobot diekspor dalam presisi **FP16** (~53 MB).
4. **TTA, Soft-Voting Ensemble & Explainable AI (Grad-CAM)**
   - **Test-Time Augmentation (TTA):** rata-rata probabilitas softmax antara citra asli dan versi *horizontal flip* saat inferensi & evaluasi.
   - **3-Model Soft-Voting Ensemble:** menggabungkan distribusi probabilitas TTA dari ketiga model untuk keputusan kolektif paling stabil.
   - **Grad-CAM (`10×10`):** mengambil aktivasi dan gradien dari lapisan konvolusi terakhir (`features[-1]` pada EfficientNetV2-S & ConvNeXt-Tiny, `layer4[-1]` pada ResNet50) menggunakan PyTorch hooks murni tanpa dependensi OpenCV.

---

## 4. Results and Analysis

Eksperimen **Top-End v3 (`320×320 + TTA`)** dilakukan pada **25.059 gambar real street-level** (**18.158** train, **3.461** validation, **3.440** test) hasil penggabungan `aliabdelmenam/rdd-2022` (tanpa foto udara drone, tersebar di 6 negara) dan pengayaan foto lubang jalan nyata `atulyakumar98/pothole-detection-dataset`, tanpa data sintetik.

### Perbandingan Performa Model (Test Set — 3.440 Gambar)

| Metrik | EfficientNetV2-S | ResNet50 | ConvNeXt-Tiny | Ensemble (3-Model) |
| :--- | :---: | :---: | :---: | :---: |
| **Accuracy (Test Set)** | 90.58% | 90.47% | 90.67% | **91.63%** |
| **Macro F1-Score** | 90.06% | 89.87% | 90.23% | **91.15%** |
| **Weighted F1-Score** | 90.59% | 90.45% | 90.69% | **91.63%** |
| **Macro Precision** | 89.84% | 90.29% | 90.09% | **91.10%** |
| **Macro Recall** | 90.31% | 89.50% | 90.40% | **91.21%** |
| **Jumlah Parameter** | **20.18M** | 23.52M | 27.82M | 71.52M |
| **Ukuran Bobot FP16** | **39.03 MB** | 45.05 MB | 53.12 MB | 137.20 MB |
| **Latensi CPU (1 gambar)** | 21.8 ms | **14.8 ms** | 21.2 ms | 57.8 ms |
| **Waktu Training (H100)** | **4.92 menit** | 5.18 menit | 6.00 menit | — |

### Performa F1-Score per Kelas

| Kelas Target | EfficientNetV2-S F1 | ResNet50 F1 | ConvNeXt-Tiny F1 | Ensemble F1 | Support (Test) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `D00_longitudinal_crack` (Retak Memanjang) | 86.70% | 87.56% | 87.06% | **88.06%** | 750 |
| `D10_transverse_crack` (Retak Melintang) | 86.96% | 86.38% | 87.72% | **88.46%** | 336 |
| `D20_alligator_crack` (Retak Buaya) | 85.70% | 84.88% | 85.79% | **87.03%** | 750 |
| `D40_pothole` (Lubang Jalan) | 92.91% | 93.01% | 92.98% | **93.84%** | 800 |
| `Normal` (Jalan Baik) | 98.01% | 97.52% | 97.63% | **98.39%** | 804 |

### Analisis Hasil
1. **Perbandingan 3 Arsitektur Tunggal:** **ConvNeXt-Tiny** menjadi model tunggal terbaik (**90.67%** Accuracy / **90.23%** Macro F1), disusul tipis oleh **EfficientNetV2-S** (**90.58%** / **90.06%** dengan bobot paling ringkas **39.03 MB**) dan **ResNet50** (**90.47%** / **89.87%** dengan latensi CPU tercepat **14.8 ms**).
2. **Keunggulan 3-Model Soft-Voting Ensemble + TTA:** Menggabungkan probabilitas TTA ketiga model melonjakkan Accuracy menjadi **91.63%** (+0.96% di atas model tunggal terbaik) dan Macro F1 menjadi **91.15%** (+0.92%), sekaligus mengungguli setiap model tunggal pada **seluruh 5 kelas target** berkat keragaman representasi fitur lintas arsitektur.
3. **Deteksi Lubang & Jalan Normal Sangat Andal:** Kelas `Normal` mencapai F1 **98.39%** dan `D40_pothole` mencapai **93.84%** pada Ensemble (hanya 5 dari 800 lubang yang terprediksi `Normal`).
4. **Pola Confusion Matrix & Efektivitas Class Weight:** Kekeliruan tersisa paling dominan berada di antara `D00` dan `D20` (53 `D00`→`D20` dan 55 `D20`→`D00` pada Ensemble) karena retak memanjang secara fisik sering berkembang menjadi jaringan retak buaya. Sementara kelas minoritas `D10` (1.682 train / 336 test) tetap mempertahankan F1 **88.46%** berkat *inverse-frequency class weights*.

### Grafik Evaluasi
![Perbandingan Model](reports/model_comparison.png)
![Confusion Matrix](reports/confusion_matrices.png)
![Kurva Training](reports/training_curves.png)
![Sampel Grad-CAM](reports/gradcam_samples.png)
![Distribusi Dataset](reports/dataset_distribution.png)

---

## 5. Live Demo Link

- **Live Web App (Dashboard RoadSense):** [https://azamriardani--roadsense-web.us-east.modal.run](https://azamriardani--roadsense-web.us-east.modal.run)
- **GitHub Repository:** [https://github.com/kebabresing/road-damage](https://github.com/kebabresing/road-damage)
