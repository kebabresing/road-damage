(() => {
  const state = {
    file: null,
    sampleName: null,
    modelChoice: "compare",
    opacity: 45,
  };

  // Elements
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const healthPill = document.getElementById("health-pill");
  const healthText = document.getElementById("health-text");

  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("file-input");
  const dropzoneEmpty = document.getElementById("dropzone-empty");
  const dropzonePreview = document.getElementById("dropzone-preview");
  const previewImg = document.getElementById("preview-img");
  const previewName = document.getElementById("preview-name");
  const clearBtn = document.getElementById("clear-btn");

  const samplesGrid = document.getElementById("samples-grid");
  const segBtns = document.querySelectorAll(".seg-btn");
  const analyzeBtn = document.getElementById("analyze-btn");
  const alertBox = document.getElementById("alert-box");

  const resultsToolbar = document.getElementById("results-toolbar");
  const opacitySlider = document.getElementById("opacity-slider");
  const opacityVal = document.getElementById("opacity-val");
  const quickViewBtns = document.querySelectorAll(".chip-btn");
  const consensusBanner = document.getElementById("consensus-banner");
  const resultsPlaceholder = document.getElementById("results-placeholder");
  const resultsGrid = document.getElementById("results-grid");
  const analyticsContent = document.getElementById("analytics-content");

  // Tabs
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      tabPanels.forEach((p) => {
        p.classList.toggle("active", p.id === `tab-${target}`);
      });
      if (target === "analytics") {
        loadAnalytics();
      }
    });
  });

  function showAlert(msg, isWarn = false) {
    if (!msg) {
      alertBox.classList.add("hidden");
      alertBox.textContent = "";
      return;
    }
    alertBox.textContent = msg;
    alertBox.className = isWarn ? "alert alert-warn" : "alert";
  }

  function setPreview(src, label) {
    previewImg.src = src;
    previewName.textContent = label;
    dropzoneEmpty.classList.add("hidden");
    dropzonePreview.classList.remove("hidden");
    analyzeBtn.disabled = false;
    showAlert(null);
  }

  function clearSelection() {
    state.file = null;
    state.sampleName = null;
    fileInput.value = "";
    dropzonePreview.classList.add("hidden");
    dropzoneEmpty.classList.remove("hidden");
    analyzeBtn.disabled = true;
    document.querySelectorAll(".sample-btn").forEach((b) => b.classList.remove("active"));
    showAlert(null);
  }

  // Dropzone events
  dropzone.addEventListener("click", (e) => {
    if (e.target === clearBtn) return;
    fileInput.click();
  });

  dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });

  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("dragover");
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    const file = e.dataTransfer?.files?.[0];
    if (file) handleChosenFile(file);
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (file) handleChosenFile(file);
  });

  clearBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    clearSelection();
  });

  function handleChosenFile(file) {
    state.file = file;
    state.sampleName = null;
    document.querySelectorAll(".sample-btn").forEach((b) => b.classList.remove("active"));
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result, file.name);
    reader.readAsDataURL(file);
  }

  // Model selector
  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modelChoice = btn.dataset.model;
      segBtns.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  // Grad-CAM Opacity live sync
  function applyOpacity(val) {
    state.opacity = Number(val);
    opacitySlider.value = state.opacity;
    opacityVal.textContent = `${state.opacity}%`;
    document.querySelectorAll(".cam-heat").forEach((img) => {
      img.style.opacity = (state.opacity / 100).toFixed(2);
    });
    quickViewBtns.forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.opacity) === state.opacity);
    });
  }

  opacitySlider.addEventListener("input", (e) => applyOpacity(e.target.value));
  quickViewBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyOpacity(btn.dataset.opacity));
  });

  // Load Health
  async function loadHealth() {
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      const models = Object.values(data.models || {});
      const totalCount = models.length;
      const loadedCount = models.filter((m) => m.loaded).length;
      if (totalCount > 0 && loadedCount === totalCount) {
        healthPill.className = "health-pill health-ready";
        healthText.textContent = `${loadedCount}/${totalCount} Model Aktif (${data.device.toUpperCase()})`;
      } else if (loadedCount > 0) {
        healthPill.className = "health-pill health-warn";
        healthText.textContent = `${loadedCount}/${totalCount} Model Aktif (${data.device.toUpperCase()})`;
      } else {
        healthPill.className = "health-pill health-warn";
        healthText.textContent = "Bobot Model Belum Dimuat";
      }
    } catch {
      healthPill.className = "health-pill health-warn";
      healthText.textContent = "Server Terhubung";
    }
  }

  // Load Samples
  async function loadSamples() {
    try {
      const res = await fetch("/api/samples");
      const data = await res.json();
      const samples = data.samples || [];
      if (!samples.length) {
        samplesGrid.innerHTML =
          '<div class="muted-text" style="grid-column: 1 / -1;">Belum ada sampel di <code>static/samples/</code>. Sampel otomatis terisi dari notebook Colab.</div>';
        return;
      }
      samplesGrid.innerHTML = "";
      samples.forEach((s) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sample-btn";
        btn.innerHTML = `
          <img src="${s.url}" alt="${s.label}" />
          <div class="sample-btn-info">
            <span class="sample-btn-code">${s.code}</span>
            <span class="sample-btn-label">${s.label}</span>
          </div>
        `;
        btn.addEventListener("click", () => {
          state.file = null;
          state.sampleName = s.filename;
          document.querySelectorAll(".sample-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          setPreview(s.url, s.filename);
        });
        samplesGrid.appendChild(btn);
      });
    } catch {
      samplesGrid.innerHTML = '<div class="muted-text">Gagal memuat daftar sampel.</div>';
    }
  }

  // Predict
  analyzeBtn.addEventListener("click", async () => {
    if (!state.file && !state.sampleName) return;

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Memproses Grad-CAM...";
    showAlert(null);

    const formData = new FormData();
    formData.append("model", state.modelChoice);
    if (state.file) {
      formData.append("image", state.file);
    } else {
      formData.append("sample_name", state.sampleName);
    }

    try {
      const res = await fetch("/api/predict", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) {
        showAlert(data.error || "Gagal memproses gambar.", Boolean(data.missing_weights));
        return;
      }

      if (data.warnings && data.warnings.length) {
        showAlert(data.warnings.join(" "), true);
      }
      renderResults(data.results || {}, data.ensemble || null);
    } catch {
      showAlert("Gagal terhubung ke server Flask.");
    } finally {
      analyzeBtn.disabled = false;
      analyzeBtn.textContent = "Analisis Kerusakan";
    }
  });

  function renderResults(results, ensemble) {
    const entries = Object.values(results);
    if (!entries.length) return;

    resultsPlaceholder.classList.add("hidden");
    resultsToolbar.classList.remove("hidden");
    resultsGrid.classList.remove("hidden");
    resultsGrid.innerHTML = "";

    if (entries.length >= 2) {
      consensusBanner.classList.remove("hidden");
      const allAgree = entries.every((m) => m.predicted_class === entries[0].predicted_class);
      const ensText = ensemble
        ? ` | Keputusan Ensemble (${ensemble.num_models || entries.length}-Model Soft-Voting): ${ensemble.label_id} (${ensemble.code}, ${ensemble.confidence.toFixed(1)}%)`
        : "";
      if (allAgree) {
        const names = entries.map((m) => m.display_name).join(", ");
        consensusBanner.className = "consensus-banner consensus-agree";
        consensusBanner.textContent = `Konsensus Penuh (${names}): ${entries[0].label_id} (${entries[0].code})${ensText}`;
      } else {
        const votes = entries
          .map((m) => `${m.display_name}: ${m.label_id} (${m.confidence}%)`)
          .join(" · ");
        consensusBanner.className = "consensus-banner consensus-diff";
        consensusBanner.textContent = `Perbedaan Model (${votes})${ensText}`;
      }
    } else {
      consensusBanner.classList.add("hidden");
    }

    entries.forEach((item) => {
      const card = document.createElement("article");
      card.className = "result-card";
      const probsHtml = item.probabilities
        .map(
          (p) => `
          <div class="prob-row">
            <span>${p.code} &middot; ${p.label_id}</span>
            <div class="prob-track">
              <div class="prob-fill" style="width: ${p.percent}%; background: ${p.color};"></div>
            </div>
            <span class="prob-pct">${p.percent.toFixed(1)}%</span>
          </div>`
        )
        .join("");

      card.innerHTML = `
        <div class="result-top">
          <span class="model-tag">${item.display_name}</span>
          <span class="latency-tag">${item.inference_ms} ms</span>
        </div>

        <div class="pred-summary">
          <div>
            <span class="sev-pill sev-${item.severity_level}">Tingkat: ${item.severity}</span>
            <h3 class="pred-title">${item.label_id}</h3>
            <div class="pred-sub">${item.code} &middot; ${item.label_en}</div>
          </div>
          <div class="conf-box">
            <div class="muted-text">Confidence</div>
            <div class="conf-num">${item.confidence.toFixed(1)}%</div>
          </div>
        </div>

        <div class="cam-stage">
          <img src="${item.images.original}" alt="Citra asli" />
          <img class="cam-heat" src="${item.images.heatmap}" alt="Heatmap Grad-CAM" style="opacity: ${(state.opacity / 100).toFixed(2)};" />
        </div>

        <div class="prob-list">${probsHtml}</div>

        <div class="diag-box">
          <p><strong>Diagnosis:</strong> ${item.description}</p>
          <p><strong>Rekomendasi Penanganan:</strong> ${item.recommendation}</p>
        </div>
      `;
      resultsGrid.appendChild(card);
    });
  }

  // Analytics Tab
  let analyticsLoaded = false;
  async function loadAnalytics() {
    if (analyticsLoaded) return;
    try {
      const res = await fetch("/api/metrics");
      const data = await res.json();
      if (!data.available) {
        analyticsContent.innerHTML = `
          <div class="card placeholder-card">
            <h3>Hasil Evaluasi Model Belum Tersedia</h3>
            <p>
              File <code>reports/metrics_summary.json</code> belum ditemukan. Jalankan notebook
              <code>notebooks/RoadSense_v3_TopEnd_Colab.ipynb</code> di Google Colab, unduh
              <code>roadsense_artifacts.zip</code>, lalu ekstrak isinya ke direktori proyek ini
              (<code>models/</code>, <code>reports/</code>, dan <code>static/samples/</code>).
            </p>
          </div>
        `;
        return;
      }

      analyticsLoaded = true;
      const ds = data.dataset || {};
      const modelOrder = ["efficientnet_v2_s", "efficientnet_b0", "resnet50", "convnext_tiny", "ensemble"];
      const activeModels = modelOrder
        .filter((k) => data.models && data.models[k])
        .map((k) => ({ key: k, ...data.models[k] }));

      const kpiCardsHtml = activeModels
        .map(
          (m) => `
          <div class="kpi-card">
            <div class="kpi-label">${m.display_name} Acc / F1</div>
            <div class="kpi-val">${(m.accuracy * 100).toFixed(2)}% <span style="font-size:14px;color:var(--muted);font-weight:600;">/ ${(m.macro_f1 * 100).toFixed(2)}%</span></div>
          </div>`
        )
        .join("");

      const modelHeaders = activeModels.map((m) => `<th>${m.display_name}</th>`).join("");
      const metricRow = (label, getter, boldEnsemble = false) =>
        `<tr><td>${label}</td>${activeModels
          .map((m) => {
            const val = getter(m);
            return `<td>${boldEnsemble && m.key === "ensemble" ? `<strong>${val}</strong>` : val}</td>`;
          })
          .join("")}</tr>`;

      const perClassRows = (ds.classes || [])
        .map((cname) => {
          const firstSupport = activeModels[0]?.per_class?.[cname]?.support || 0;
          const cells = activeModels
            .map((m) => {
              const pc = (m.per_class && m.per_class[cname]) || {};
              const txt = `${((pc.f1_score || 0) * 100).toFixed(2)}%`;
              return `<td>${m.key === "ensemble" ? `<strong>${txt}</strong>` : txt}</td>`;
            })
            .join("");
          return `<tr><td><code>${cname}</code></td>${cells}<td>${firstSupport}</td></tr>`;
        })
        .join("");

      const chartMeta = [
        ["model_comparison.png", "Perbandingan Metrik Test Set"],
        ["confusion_matrices.png", "Confusion Matrix"],
        ["training_curves.png", "Kurva Loss & Macro F1"],
        ["gradcam_samples.png", "Sampel Visualisasi Grad-CAM"],
        ["dataset_distribution.png", "Distribusi Dataset per Split"],
      ];

      const chartsHtml = chartMeta
        .filter(([key]) => data.charts && data.charts[key])
        .map(
          ([key, title]) => `
          <div class="card chart-card">
            <h3>${title}</h3>
            <img src="${data.charts[key]}" alt="${title}" loading="lazy" />
          </div>`
        )
        .join("");

      analyticsContent.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Total Dataset Crop</div>
            <div class="kpi-val">${(ds.total_images || 0).toLocaleString("id-ID")}</div>
          </div>
          ${kpiCardsHtml}
        </div>

        <div class="card" style="margin-bottom: 18px;">
          <div class="card-header">
            <h2>Perbandingan Ringkas Model (Test Set: ${ds.test_total || 0} gambar)</h2>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Metrik</th>
                  ${modelHeaders}
                </tr>
              </thead>
              <tbody>
                ${metricRow("Accuracy", (m) => `${(m.accuracy * 100).toFixed(2)}%`, true)}
                ${metricRow("Macro F1-Score", (m) => `${(m.macro_f1 * 100).toFixed(2)}%`, true)}
                ${metricRow("Macro Precision", (m) => `${(m.macro_precision * 100).toFixed(2)}%`, true)}
                ${metricRow("Macro Recall", (m) => `${(m.macro_recall * 100).toFixed(2)}%`, true)}
                ${metricRow("Jumlah Parameter", (m) => `${m.params_millions}M`)}
                ${metricRow("Ukuran Checkpoint FP16", (m) => `${m.checkpoint_mb} MB`)}
                ${metricRow("Latensi CPU (1 gambar)", (m) => `${m.cpu_latency_ms} ms`)}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2>F1-Score per Kelas</h2>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Kelas</th>
                  ${activeModels.map((m) => `<th>${m.display_name} F1</th>`).join("")}
                  <th>Support</th>
                </tr>
              </thead>
              <tbody>${perClassRows}</tbody>
            </table>
          </div>
        </div>

        <div class="charts-grid">${chartsHtml}</div>
      `;
    } catch {
      analyticsContent.innerHTML =
        '<div class="alert">Gagal membaca metrik evaluasi model.</div>';
    }
  }

  loadHealth();
  loadSamples();
})();
