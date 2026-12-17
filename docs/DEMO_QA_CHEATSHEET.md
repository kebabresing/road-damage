# Panduan Tanya Jawab Demo UAP — RoadSense (Top-End v3)

Dokumen ini merangkum poin penting untuk menghadapi sesi penjelasan hasil dan tanya jawab dengan asisten (bobot **40% total nilai**).

---

### 1. Kenapa memilih dataset RDD2022 + pengayaan lubang jalan, dan bagaimana cara mengonversinya?
- **Sumber Utama:** Kaggle [`aliabdelmenam/rdd-2022`](https://www.kaggle.com/datasets/aliabdelmenam/rdd-2022) (`RDD_SPLIT`, turunan resmi CRDDC'2022 oleh Universitas Tokyo dari 6 negara: Jepang, Norwegia, India, Tiongkok, AS, Ceko).
- **Penyaringan Street-Level:** Citra udara `China_Drone` dilewati agar model 100% fokus mempelajari perspektif permukaan jalan setinggi kamera kendaraan/pengguna (*street-level*).
- **Pengayaan Dunia Nyata:** Ditambah dataset lubang jalan nyata [`atulyakumar98/pothole-detection-dataset`](https://www.kaggle.com/datasets/atulyakumar98/pothole-detection-dataset) (dibagi deterministik 70/15/15 ke `D40_pothole` dan `Normal`) supaya model kuat menangani lubang aspal dunia nyata termasuk yang tergenang air.
- **Konversi Deteksi ke Klasifikasi:** Tiap kotak kerusakan berukuran minimal `48x48 px` dipotong dengan padding konteks 40% (`1.40x`) lalu di-resize ke **`320×320`**. Frame tanpa kotak kerusakan diambil crop perkerasan jalannya untuk kelas `Normal`.

---

### 2. Bagaimana menghindari *Data Leakage* saat membuat dataset crop?
- Pembagian `train` (70%), `validation` (15%), dan `test` (15%) dilakukan **pada level foto asli sebelum pemotongan**, mempertahankan split asli RDD2022 (dan split terpisah 70/15/15 untuk dataset lubang tambahan).
- Potongan dari foto yang sama **tidak pernah** tercampur antara `train` dan `test`.

---

### 3. Bagaimana menangani ketidakseimbangan kelas (*Class Imbalance*)?
- Pada RDD2022, `D00` mendominasi sementara `D10` (retak melintang tipis) lebih sedikit (1.682 train / 336 test setelah filter `< 48 px`).
- Tiga langkah yang diterapkan:
  1. Membatasi jumlah maksimum crop RDD2022 per kelas (*cap* 4.000 di train, 750 di val/test).
  2. Menghitung *inverse-frequency class weights* untuk `nn.CrossEntropyLoss(weight=class_weights, label_smoothing=0.05)`.
  3. Memilih checkpoint terbaik berdasarkan **Validation Macro F1-Score** (bukan sekadar Accuracy).

---

### 4. Kenapa membandingkan EfficientNetV2-S, ResNet50, dan ConvNeXt-Tiny + Soft-Voting Ensemble?
- **EfficientNetV2-S** (20,18M param, **39,03 MB** FP16): memakai *Fused-MBConv* + *compound scaling*; paling ringkas ukurannya dan tetap akurat (**90,58%**).
- **ResNet50** (23,52M param, 45,05 MB FP16): arsitektur residual klasik dengan *skip connections*; tercepat di CPU (**14,8 ms**) dan tetap kompetitif (**90,47%**).
- **ConvNeXt-Tiny** (27,82M param, 53,12 MB FP16): CNN modern berbasis *7×7 depthwise convolutions* dan *LayerNorm*; model tunggal paling akurat (**90,67%** Acc, **90,23%** Macro F1).
- **3-Model Soft-Voting Ensemble + TTA:** Merata-ratakan probabilitas *Test-Time Augmentation* (Original + Horizontal Flip) dari ketiga model sehingga akurasi naik signifikan ke **91,63%** dan Macro F1 **91,15%** (mengalahkan semua model tunggal di setiap kelas).

---

### 5. Bagaimana cara kerja Grad-CAM secara singkat?
1. Gambar `320×320` melewati backbone CNN sampai **lapisan konvolusi terakhir** (`features[-1]` pada EfficientNetV2-S & ConvNeXt-Tiny, `layer4[-1]` pada ResNet50) membentuk peta fitur spasial `10×10` ($A^k$).
2. Gradien skor kelas prediksi ($\frac{\partial y^c}{\partial A^k}$) dirata-ratakan secara spasial (*Global Average Pooling*) untuk memperoleh bobot kepentingan $\alpha_k^c$.
3. Kombinasi linear $\text{ReLU}\left(\sum_k \alpha_k^c A^k\right)$ di-upsample menjadi heatmap untuk menunjukkan bagian retak/lubang yang memicu keputusan model.

---

### 6. Kenapa bobot disimpan dalam FP16 lalu diubah ke FP32 saat load?
- File `state_dict` FP32 untuk `ConvNeXt-Tiny` (~106 MB) dan `ResNet50` (~90 MB) melebihi/mendekati batas file GitHub 100 MB.
- Dengan menyimpan tensor floating-point sebagai **FP16** (`half()`), ukurannya turun setengahnya (**39,03 MB**, **45,05 MB**, **53,12 MB**), aman di GitHub tanpa Git LFS, dan saat web dimuat langsung di-cast ke FP32 agar kompatibel dengan CPU server.

---

### 7. Ringkasan Angka Hasil Eksperimen v3 (Untuk Dijelaskan ke Asisten)
- **Total Dataset Real Street-Level:** **25.059 gambar** (**18.158** train / **3.461** val / **3.440** test; 24.378 dari RDD2022 + 681 dari dataset lubang jalan dunia nyata).
- **Performa Test Set (320×320 + TTA):**
  - **EfficientNetV2-S:** Accuracy **90,58%**, Macro F1 **90,06%**, bobot **39,03 MB**, CPU **21,8 ms**
  - **ResNet50:** Accuracy **90,47%**, Macro F1 **89,87%**, bobot **45,05 MB**, CPU **14,8 ms**
  - **ConvNeXt-Tiny:** Accuracy **90,67%**, Macro F1 **90,23%**, bobot **53,12 MB**, CPU **21,2 ms**
  - **Ensemble (3-Model):** Accuracy **91,63%**, Macro F1 **91,15%**, Macro Precision **91,10%**, Macro Recall **91,21%**
- **Performa per Kelas (Ensemble):** `Normal` **98,39%**, `D40_pothole` **93,84%**, `D10_transverse_crack` **88,46%**, `D00_longitudinal_crack` **88,06%**, `D20_alligator_crack` **87,03%**.
- **Insight Confusion Matrix:** Kekeliruan tersering tetap antara **D00** dan **D20** (53 `D00`→`D20` & 55 `D20`→`D00` pada Ensemble) karena kedekatan bentuk fisik retak memanjang dan retak buaya; sedangkan kelas `D40` (Lubang) sangat jarang lolos ke `Normal` (hanya 5 dari 800 sampel uji).
