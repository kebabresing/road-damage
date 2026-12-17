import { useState } from "react";

import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";
import { AdaptiveGlassButton, AdaptiveGlassTabs } from "@/components/AdaptiveGlass";
import type { ClassMeta, MetricsResponse, ModelMetricsSummary } from "@/types/roadsense";

interface AnalyticsViewProps {
  metrics: MetricsResponse | null;
  loading: boolean;
  classInfo?: Record<string, ClassMeta>;
}

const MODEL_ORDER = [
  "efficientnet_v2_s",
  "efficientnet_b0",
  "resnet50",
  "convnext_tiny",
  "ensemble",
];

const CHART_OPTIONS: Array<{ key: string; shortLabel: string; title: string }> = [
  {
    key: "model_comparison.png",
    shortLabel: "Perbandingan",
    title: "Perbandingan Metrik Test Set",
  },
  {
    key: "confusion_matrices.png",
    shortLabel: "Confusion Matrix",
    title: "Confusion Matrix per Arsitektur",
  },
  {
    key: "training_curves.png",
    shortLabel: "Kurva Training",
    title: "Kurva Training Loss & Validation Macro F1",
  },
  {
    key: "dataset_distribution.png",
    shortLabel: "Distribusi Dataset",
    title: "Distribusi Dataset per Split",
  },
  {
    key: "gradcam_samples.png",
    shortLabel: "Sampel Grad-CAM",
    title: "Sampel Visualisasi Grad-CAM Test Set",
  },
];

const BENTO_PREVIEW_CHARTS: Array<{ key: string; title: string }> = [
  { key: "model_comparison.png", title: "Grafik Perbandingan Test Set" },
  { key: "dataset_distribution.png", title: "Distribusi Dataset per Split" },
];

function renderModelHeader(model: { key: string; display_name: string }) {
  if (model.key === "ensemble") return "Ensemble";
  if (model.key === "efficientnet_v2_s") {
    return (
      <>
        <span className="hidden 2xl:inline">EfficientNetV2-S</span>
        <span className="2xl:hidden">EffNetV2-S</span>
      </>
    );
  }
  if (model.key === "convnext_tiny") {
    return (
      <>
        <span className="hidden 2xl:inline">ConvNeXt-Tiny</span>
        <span className="2xl:hidden">ConvNeXt</span>
      </>
    );
  }
  return model.display_name;
}

const COUNTRY_LABELS: Record<string, string> = {
  Japan: "Jepang",
  Norway: "Norwegia",
  India: "India",
  United: "Amerika Serikat",
  China: "Tiongkok (Street)",
  Czech: "Republik Ceko",
};

export function AnalyticsView({ metrics, loading, classInfo = {} }: AnalyticsViewProps) {
  const [section, setSection] = useState<"tables" | "dataset" | "charts">(() => {
    if (typeof window === "undefined") return "tables";
    const sub = new URLSearchParams(window.location.search).get("sub");
    return sub === "dataset" || sub === "charts" ? sub : "tables";
  });
  const [selectedChartKey, setSelectedChartKey] = useState<string>("model_comparison.png");
  const [zoomChart, setZoomChart] = useState<{ src: string; title: string } | null>(null);

  if (loading && !metrics) {
    return (
      <div
        aria-live="polite"
        className="glass-surface rounded-[22px] border border-white/[0.09] p-8 text-center text-[14px] text-neutral-300"
      >
        <h1 className="sr-only">Analisis Evaluasi Model</h1>
        Memuat hasil evaluasi model dari <code>reports/metrics_summary.json</code>…
      </div>
    );
  }

  if (!metrics || !metrics.available || !metrics.models) {
    return (
      <div className="glass-surface rounded-[22px] border border-white/[0.09] p-6">
        <h1 className="text-[17px] font-semibold text-white">Hasil Evaluasi Model Belum Tersedia</h1>
        <p className="mt-2 text-[14px] leading-relaxed text-neutral-300">
          File <code>reports/metrics_summary.json</code> belum ditemukan. Jalankan notebook{" "}
          <code>notebooks/RoadSense_v3_TopEnd_Colab.ipynb</code> di Google Colab lalu ekstrak hasil
          artefaknya ke folder <code>models/</code>, <code>reports/</code>, dan{" "}
          <code>static/samples/</code>.
        </p>
      </div>
    );
  }

  const ds = metrics.dataset;
  const dsStats = metrics.dataset_stats;
  const trainTotal = ds?.train_total || dsStats?.splits?.train?.total_saved || 0;
  const valTotal = ds?.val_total || dsStats?.splits?.val?.total_saved || 0;
  const testTotal = ds?.test_total || dsStats?.splits?.test?.total_saved || 0;
  const grandTotal = ds?.total_images || dsStats?.total_saved || trainTotal + valTotal + testTotal;
  const pctOf = (n: number) => (grandTotal > 0 ? ((n / grandTotal) * 100).toFixed(1) : "0.0");

  const splitExternalSum = (split: "train" | "val" | "test") =>
    Object.values(dsStats?.external_added?.[split] || {}).reduce((acc, v) => acc + v, 0);
  const totalExternalAdded =
    splitExternalSum("train") + splitExternalSum("val") + splitExternalSum("test");

  const totalScannedFrames =
    (dsStats?.splits?.train?.scanned_frames || 0) +
    (dsStats?.splits?.val?.scanned_frames || 0) +
    (dsStats?.splits?.test?.scanned_frames || 0);

  const countryTotals: Array<{ code: string; label: string; count: number }> = (() => {
    const map: Record<string, number> = {};
    for (const splitKey of ["train", "val", "test"] as const) {
      const seen = dsStats?.splits?.[splitKey]?.countries_seen || {};
      for (const [country, count] of Object.entries(seen)) {
        map[country] = (map[country] || 0) + count;
      }
    }
    return Object.entries(map)
      .map(([code, count]) => ({ code, label: COUNTRY_LABELS[code] || code, count }))
      .sort((a, b) => b.count - a.count);
  })();
  const maxCountryCount = countryTotals[0]?.count || 1;

  const activeModels: Array<{ key: string } & ModelMetricsSummary> = MODEL_ORDER.filter(
    (k) => metrics.models && metrics.models[k]
  ).map((k) => ({ key: k, ...metrics.models![k] }));

  const findMax = (getter: (m: ModelMetricsSummary) => number) =>
    Math.max(...activeModels.map(getter));

  const bestAcc = findMax((m) => m.accuracy);
  const bestF1 = findMax((m) => m.macro_f1);
  const bestPrec = findMax((m) => m.macro_precision);
  const bestRec = findMax((m) => m.macro_recall);

  const availableCharts = CHART_OPTIONS.filter((c) => Boolean(metrics.charts?.[c.key]));
  const activeChart =
    availableCharts.find((c) => c.key === selectedChartKey) || availableCharts[0] || null;
  const activeChartSrc = activeChart ? metrics.charts?.[activeChart.key] : undefined;

  const bentoCharts = BENTO_PREVIEW_CHARTS.filter((c) => Boolean(metrics.charts?.[c.key]));
  const totalTestSupport =
    ds?.test_total ||
    (ds?.classes || []).reduce(
      (sum, cname) => sum + (activeModels[0]?.per_class?.[cname]?.support || 0),
      0
    );

  return (
    <div className="flex w-full min-w-0 min-h-0 flex-1 flex-col gap-3">
      <h1 className="sr-only">Analisis Evaluasi Model</h1>

      {/* KPI Cards */}
      <div className="grid w-full min-w-0 shrink-0 grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
        <div className="glass-surface col-span-2 min-w-0 rounded-[22px] border px-4 py-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-white/30 sm:col-span-1">
          <div className="text-[12.5px] font-medium text-neutral-300">Total Dataset Real</div>
          <div className="mt-1 text-[24px] leading-tight font-bold tracking-[-0.02em] text-blue-400 tabular-nums">
            {grandTotal.toLocaleString("id-ID")}
          </div>
          <div className="mt-0.5 truncate text-[11.5px] text-neutral-400 tabular-nums">
            Train {trainTotal.toLocaleString("id-ID")} &middot; Val{" "}
            {valTotal.toLocaleString("id-ID")} &middot; Test {testTotal.toLocaleString("id-ID")}
          </div>
        </div>

        {activeModels.map((m) => {
          const isEns = m.key === "ensemble";
          return (
            <div
              key={m.key}
              className={`min-w-0 rounded-[22px] border px-4 py-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 ${isEns
                ? "glass-dock border-blue-400/50 bg-blue-500/[0.14] hover:border-blue-300/70"
                : "glass-surface hover:border-white/30"
                }`}
            >
              <div translate="no" className="truncate text-[12.5px] font-medium text-neutral-300">
                {m.display_name}
              </div>
              <div
                className={`mt-1 text-[24px] leading-tight font-bold tracking-[-0.02em] tabular-nums ${isEns ? "text-sky-300" : "text-white"
                  }`}
              >
                {(m.accuracy * 100).toFixed(2)}%
              </div>
              <div className="mt-0.5 text-[12px] text-neutral-400 tabular-nums">
                Macro F1: {(m.macro_f1 * 100).toFixed(2)}%
              </div>
            </div>
          );
        })}
      </div>

      {/* Sub-Navigation Bar: Overview Bento vs All 5 Full Charts */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2.5">
        <AdaptiveGlassTabs
          aria-label="Tampilan Analisis Model"
          size="md"
          value={section}
          onValueChange={setSection}
          highlightClassName="glass-lens-pill"
          className="border border-white/[0.10] bg-white/[0.04]"
          options={[
            { value: "tables", label: "Tabel & Ringkasan" },
            { value: "dataset", label: "Detail Dataset" },
            { value: "charts", label: `Grafik Evaluasi (${availableCharts.length})` },
          ]}
        />

        {section === "charts" && availableCharts.length > 0 && (
          <div className="no-scrollbar max-w-full overflow-x-auto pb-0.5">
            <AdaptiveGlassTabs
              aria-label="Pilih Grafik Evaluasi"
              size="sm"
              value={activeChart?.key ?? null}
              onValueChange={setSelectedChartKey}
              highlightClassName="glass-lens-pill"
              className="border border-white/[0.10] bg-white/[0.04]"
              options={availableCharts.map((c) => ({
                value: c.key,
                label: c.shortLabel,
              }))}
            />
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        {section === "tables" ? (
          <div className="desktop-fit-pane flex min-h-0 w-full min-w-0 flex-1 flex-col gap-3">
            {/* Top Row: Two Compact Side-by-Side Comparison Tables */}
            <div className="grid w-full min-w-0 shrink-0 grid-cols-1 gap-3.5 xl:grid-cols-2">
              {/* Overall Comparison Table */}
              <div className="glass-surface flex w-full min-w-0 flex-col rounded-[22px] border p-4">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-[15px] font-semibold text-white">
                    Perbandingan Performa Test Set ({(ds?.test_total || 0).toLocaleString("id-ID")}{" "}
                    Gambar)
                  </h2>
                  <div className="flex items-center gap-2 text-[11.5px] text-neutral-400">
                    {ds?.name && <span className="hidden sm:inline">{ds.name}</span>}
                    <span className="text-neutral-500 md:hidden">Geser &rarr;</span>
                  </div>
                </div>
                <div className="w-full overflow-x-auto">
                  <table className="w-full border-collapse text-[13px]">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400">
                        <th className="py-1.5 pr-3 text-left font-semibold max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Metrik
                        </th>
                        {activeModels.map((m) => (
                          <th
                            key={m.key}
                            title={m.display_name}
                            translate="no"
                            className="whitespace-nowrap px-2 py-1.5 text-right font-semibold 2xl:px-2.5"
                          >
                            {renderModelHeader(m)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] tabular-nums">
                      <tr className="transition-colors hover:bg-white/[0.025]">
                        <td className="py-1.5 pr-3 text-neutral-300 max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Accuracy
                        </td>
                        {activeModels.map((m) => (
                          <td
                            key={m.key}
                            className={`whitespace-nowrap px-2.5 py-1.5 text-right ${m.accuracy === bestAcc ? "font-bold text-sky-300" : "text-neutral-200"
                              }`}
                          >
                            {(m.accuracy * 100).toFixed(2)}%
                          </td>
                        ))}
                      </tr>
                      <tr className="transition-colors hover:bg-white/[0.025]">
                        <td className="py-1.5 pr-3 text-neutral-300 max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Macro F1-Score
                        </td>
                        {activeModels.map((m) => (
                          <td
                            key={m.key}
                            className={`whitespace-nowrap px-2.5 py-1.5 text-right ${m.macro_f1 === bestF1 ? "font-bold text-sky-300" : "text-neutral-200"
                              }`}
                          >
                            {(m.macro_f1 * 100).toFixed(2)}%
                          </td>
                        ))}
                      </tr>
                      <tr className="transition-colors hover:bg-white/[0.025]">
                        <td className="py-1.5 pr-3 text-neutral-300 max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Macro Precision
                        </td>
                        {activeModels.map((m) => (
                          <td
                            key={m.key}
                            className={`whitespace-nowrap px-2.5 py-1.5 text-right ${m.macro_precision === bestPrec
                              ? "font-bold text-sky-300"
                              : "text-neutral-200"
                              }`}
                          >
                            {(m.macro_precision * 100).toFixed(2)}%
                          </td>
                        ))}
                      </tr>
                      <tr className="transition-colors hover:bg-white/[0.025]">
                        <td className="py-1.5 pr-3 text-neutral-300 max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Macro Recall
                        </td>
                        {activeModels.map((m) => (
                          <td
                            key={m.key}
                            className={`whitespace-nowrap px-2.5 py-1.5 text-right ${m.macro_recall === bestRec
                              ? "font-bold text-sky-300"
                              : "text-neutral-200"
                              }`}
                          >
                            {(m.macro_recall * 100).toFixed(2)}%
                          </td>
                        ))}
                      </tr>
                      <tr className="transition-colors hover:bg-white/[0.025]">
                        <td className="py-1.5 pr-3 text-neutral-300 max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Parameter
                        </td>
                        {activeModels.map((m) => (
                          <td
                            key={m.key}
                            className="whitespace-nowrap px-2.5 py-1.5 text-right text-neutral-300"
                          >
                            {m.params_millions}M
                          </td>
                        ))}
                      </tr>
                      <tr className="transition-colors hover:bg-white/[0.025]">
                        <td className="py-1.5 pr-3 text-neutral-300 max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Bobot FP16
                        </td>
                        {activeModels.map((m) => (
                          <td
                            key={m.key}
                            className="whitespace-nowrap px-2.5 py-1.5 text-right text-neutral-300"
                          >
                            {m.checkpoint_mb}&nbsp;MB
                          </td>
                        ))}
                      </tr>
                      <tr className="transition-colors hover:bg-white/[0.025]">
                        <td className="py-1.5 pr-3 text-neutral-300 max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Latensi CPU
                        </td>
                        {activeModels.map((m) => (
                          <td
                            key={m.key}
                            className="whitespace-nowrap px-2.5 py-1.5 text-right text-neutral-300"
                          >
                            {m.cpu_latency_ms}&nbsp;ms
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Per-Class F1 Table */}
              <div className="glass-surface flex w-full min-w-0 flex-col rounded-[22px] border p-4">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-[15px] font-semibold text-white">F1-Score per Kelas</h2>
                  <span className="text-[11.5px] text-neutral-400">
                    <span className="md:hidden">Geser &rarr;</span>
                    <span className="hidden md:inline">5 Kelas Target RDD2022</span>
                  </span>
                </div>
                <div className="w-full overflow-x-auto">
                  <table className="w-full border-collapse text-[12.5px] 2xl:text-[13px]">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400">
                        <th className="py-1.5 pr-2 text-left font-semibold max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Kelas
                        </th>
                        {activeModels.map((m) => (
                          <th
                            key={m.key}
                            title={`${m.display_name} F1-Score`}
                            translate="no"
                            className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold 2xl:px-2"
                          >
                            {renderModelHeader(m)}
                          </th>
                        ))}
                        <th className="whitespace-nowrap py-1.5 pl-2 text-right font-semibold">
                          Support
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] tabular-nums">
                      {(ds?.classes || []).map((cname) => {
                        const rowBest = Math.max(
                          ...activeModels.map((m) => m.per_class?.[cname]?.f1_score || 0)
                        );
                        const support = activeModels[0]?.per_class?.[cname]?.support || 0;
                        const info = classInfo[cname];
                        return (
                          <tr
                            key={cname}
                            className="transition-colors hover:bg-white/[0.025]"
                          >
                            <td className="py-1.5 pr-2 whitespace-nowrap max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                              {info ? (
                                <div className="flex items-center gap-1.5">
                                  <span
                                    translate="no"
                                    className="inline-block rounded border px-1.5 py-0.5 font-mono text-[11px] leading-none font-bold"
                                    style={{ borderColor: info.color, color: info.color }}
                                  >
                                    {info.code}
                                  </span>
                                  <span className="text-neutral-200">{info.label_id}</span>
                                </div>
                              ) : (
                                <code translate="no">{cname}</code>
                              )}
                            </td>
                            {activeModels.map((m) => {
                              const val = m.per_class?.[cname]?.f1_score || 0;
                              return (
                                <td
                                  key={m.key}
                                  className={`whitespace-nowrap px-1.5 py-1.5 text-right 2xl:px-2 ${
                                    val === rowBest
                                      ? "font-bold text-sky-300"
                                      : "text-neutral-200"
                                  }`}
                                >
                                  {(val * 100).toFixed(2)}%
                                </td>
                              );
                            })}
                            <td className="whitespace-nowrap py-1.5 pl-2 text-right text-neutral-400">
                              {support.toLocaleString("id-ID")}
                            </td>
                          </tr>
                        );
                      })}
                      <tr className="border-t border-white/15 bg-white/[0.02] font-semibold">
                        <td className="py-1.5 pr-2 text-white max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Macro F1
                        </td>
                        {activeModels.map((m) => (
                          <td
                            key={m.key}
                            className={`whitespace-nowrap px-1.5 py-1.5 text-right 2xl:px-2 ${
                              m.macro_f1 === bestF1 ? "text-sky-300" : "text-neutral-100"
                            }`}
                          >
                            {(m.macro_f1 * 100).toFixed(2)}%
                          </td>
                        ))}
                        <td className="whitespace-nowrap py-1.5 pl-2 text-right text-neutral-300">
                          {totalTestSupport.toLocaleString("id-ID")}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Bottom Row: Paired Preview Charts filling remaining viewport cleanly */}
            {bentoCharts.length > 0 && (
              <div className="grid w-full min-w-0 flex-1 grid-cols-1 gap-3.5 xl:grid-cols-2 xl:grid-rows-[minmax(0,1fr)]">
                {bentoCharts.map((c) => {
                  const src = metrics.charts?.[c.key];
                  if (!src) return null;
                  return (
                    <div
                      key={c.key}
                      className="glass-surface flex min-h-[240px] min-w-0 flex-col rounded-[22px] border p-3.5 sm:p-4 xl:min-h-[200px]"
                    >
                      <div className="mb-2 flex shrink-0 items-center justify-between gap-2">
                        <h3 className="text-[14px] font-semibold text-white">{c.title}</h3>
                        <AdaptiveGlassButton
                          size="sm"
                          material="clear"
                          tint={0.2}
                          onClick={() => setZoomChart({ src, title: c.title })}
                        >
                          Perbesar
                        </AdaptiveGlassButton>
                      </div>
                      <div className="relative min-h-[175px] w-full flex-1 overflow-hidden rounded-[12px] border border-white/[0.07] bg-[#090d12]">
                        <button
                          type="button"
                          aria-label={`Perbesar grafik ${c.title}`}
                          onClick={() => setZoomChart({ src, title: c.title })}
                          className="absolute inset-0 flex size-full cursor-zoom-in items-center justify-center p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                          <img
                            src={src}
                            alt={c.title}
                            className="h-full w-full object-contain"
                          />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : section === "dataset" ? (
          <div className="desktop-fit-pane flex min-h-0 w-full min-w-0 flex-1 flex-col gap-3">
            {/* Split Overview Strip: Proportion Bar + 3 Split Cards */}
            <div className="glass-surface shrink-0 rounded-[22px] border p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-[15.5px] font-semibold text-white">
                    Pembagian Dataset (Train / Validation / Test)
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-neutral-400">
                    {grandTotal.toLocaleString("id-ID")} citra crop 320&times;320 dari{" "}
                    {totalScannedFrames.toLocaleString("id-ID")} foto jalan asli
                    {totalExternalAdded > 0
                      ? ` + ${totalExternalAdded.toLocaleString("id-ID")} citra pengayaan lubang jalan`
                      : ""}{" "}
                    &mdash; dipisah ketat di level foto asli (bebas data leakage).
                  </p>
                </div>
                <span className="rounded-full border border-blue-400/30 bg-blue-500/12 px-2.5 py-0.5 text-[12px] font-medium text-blue-300 tabular-nums">
                  {pctOf(trainTotal)}% / {pctOf(valTotal)}% / {pctOf(testTotal)}%
                </span>
              </div>

              {/* Stacked Split Ratio Bar */}
              <div
                aria-label="Proporsi pembagian dataset Train, Validation, dan Test"
                className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
              >
                <div
                  style={{ width: `${pctOf(trainTotal)}%` }}
                  className="h-full bg-blue-500"
                  title={`Train: ${trainTotal.toLocaleString("id-ID")} (${pctOf(trainTotal)}%)`}
                />
                <div
                  style={{ width: `${pctOf(valTotal)}%` }}
                  className="h-full bg-sky-400"
                  title={`Validation: ${valTotal.toLocaleString("id-ID")} (${pctOf(valTotal)}%)`}
                />
                <div
                  style={{ width: `${pctOf(testTotal)}%` }}
                  className="h-full bg-emerald-400"
                  title={`Test: ${testTotal.toLocaleString("id-ID")} (${pctOf(testTotal)}%)`}
                />
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3">
                <div className="glass-tile rounded-[14px] border border-white/[0.11] px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue-300">
                      <span aria-hidden="true" className="size-2 rounded-full bg-blue-500" />
                      Training Set
                    </span>
                    <span className="font-mono text-[12px] text-neutral-400 tabular-nums">
                      {pctOf(trainTotal)}%
                    </span>
                  </div>
                  <div className="mt-1 text-[20px] font-bold text-white tabular-nums">
                    {trainTotal.toLocaleString("id-ID")}{" "}
                    <span className="text-[12.5px] font-normal text-neutral-400">citra</span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-neutral-400 tabular-nums">
                    Dari {(dsStats?.splits?.train?.scanned_frames || 0).toLocaleString("id-ID")}{" "}
                    frame asli
                    {splitExternalSum("train") > 0
                      ? ` (+${splitExternalSum("train")} pothole/normal)`
                      : ""}
                    . Digunakan untuk melatih bobot model.
                  </p>
                </div>

                <div className="glass-tile rounded-[14px] border border-white/[0.11] px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-sky-300">
                      <span aria-hidden="true" className="size-2 rounded-full bg-sky-400" />
                      Validation Set
                    </span>
                    <span className="font-mono text-[12px] text-neutral-400 tabular-nums">
                      {pctOf(valTotal)}%
                    </span>
                  </div>
                  <div className="mt-1 text-[20px] font-bold text-white tabular-nums">
                    {valTotal.toLocaleString("id-ID")}{" "}
                    <span className="text-[12.5px] font-normal text-neutral-400">citra</span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-neutral-400 tabular-nums">
                    Dari {(dsStats?.splits?.val?.scanned_frames || 0).toLocaleString("id-ID")} frame
                    asli
                    {splitExternalSum("val") > 0 ? ` (+${splitExternalSum("val")} tambahan)` : ""}.
                    Untuk memilih checkpoint Macro F1 terbaik.
                  </p>
                </div>

                <div className="glass-tile rounded-[14px] border border-white/[0.11] px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-emerald-300">
                      <span aria-hidden="true" className="size-2 rounded-full bg-emerald-400" />
                      Test Set (Held-Out)
                    </span>
                    <span className="font-mono text-[12px] text-neutral-400 tabular-nums">
                      {pctOf(testTotal)}%
                    </span>
                  </div>
                  <div className="mt-1 text-[20px] font-bold text-white tabular-nums">
                    {testTotal.toLocaleString("id-ID")}{" "}
                    <span className="text-[12.5px] font-normal text-neutral-400">citra</span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-neutral-400 tabular-nums">
                    Dari {(dsStats?.splits?.test?.scanned_frames || 0).toLocaleString("id-ID")} frame
                    asli
                    {splitExternalSum("test") > 0
                      ? ` (+${splitExternalSum("test")} tambahan)`
                      : ""}
                    . Evaluasi akhir murni (unseen data).
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom 2-Column Bento: Per-Class Split Table + Sources & Countries */}
            <div className="grid min-h-0 w-full min-w-0 flex-1 grid-cols-1 gap-3.5 xl:grid-cols-2">
              {/* Left: Per-Class Train/Val/Test Table */}
              <div className="glass-surface no-scrollbar desktop-scroll-pane flex w-full min-w-0 flex-col rounded-[22px] border p-4">
                <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-white">
                    Distribusi Jumlah Gambar per Kelas
                  </h3>
                  <span className="text-[12px] text-neutral-400">5 Kelas Target</span>
                </div>
                <div className="w-full overflow-x-auto">
                  <table className="w-full border-collapse text-[13px]">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400">
                        <th className="py-2 pr-2 text-left font-semibold max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Kelas
                        </th>
                        <th className="whitespace-nowrap px-2 py-2 text-right font-semibold text-blue-300">
                          Train
                        </th>
                        <th className="whitespace-nowrap px-2 py-2 text-right font-semibold text-sky-300">
                          Val
                        </th>
                        <th className="whitespace-nowrap px-2 py-2 text-right font-semibold text-emerald-300">
                          Test
                        </th>
                        <th className="whitespace-nowrap px-2 py-2 text-right font-semibold text-white">
                          Total
                        </th>
                        <th className="whitespace-nowrap py-2 pl-2 text-right font-semibold">
                          Porsi
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] tabular-nums">
                      {(ds?.classes || []).map((cname) => {
                        const tr = dsStats?.splits?.train?.saved_crops?.[cname] || 0;
                        const vl = dsStats?.splits?.val?.saved_crops?.[cname] || 0;
                        const ts =
                          dsStats?.splits?.test?.saved_crops?.[cname] ||
                          activeModels[0]?.per_class?.[cname]?.support ||
                          0;
                        const rowSum = tr + vl + ts;
                        const info = classInfo[cname];
                        return (
                          <tr key={cname} className="transition-colors hover:bg-white/[0.025]">
                            <td className="py-2 pr-2 whitespace-nowrap max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                              {info ? (
                                <div className="flex items-center gap-1.5">
                                  <span
                                    translate="no"
                                    className="inline-block rounded border px-1.5 py-0.5 font-mono text-[11px] leading-none font-bold"
                                    style={{ borderColor: info.color, color: info.color }}
                                  >
                                    {info.code}
                                  </span>
                                  <span className="text-neutral-200">{info.label_id}</span>
                                </div>
                              ) : (
                                <code translate="no">{cname}</code>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-2 py-2 text-right text-neutral-200">
                              {tr.toLocaleString("id-ID")}
                            </td>
                            <td className="whitespace-nowrap px-2 py-2 text-right text-neutral-200">
                              {vl.toLocaleString("id-ID")}
                            </td>
                            <td className="whitespace-nowrap px-2 py-2 text-right text-neutral-200">
                              {ts.toLocaleString("id-ID")}
                            </td>
                            <td className="whitespace-nowrap px-2 py-2 text-right font-semibold text-white">
                              {rowSum.toLocaleString("id-ID")}
                            </td>
                            <td className="whitespace-nowrap py-2 pl-2 text-right text-neutral-400">
                              {pctOf(rowSum)}%
                            </td>
                          </tr>
                        );
                      })}
                      <tr className="border-t border-white/15 bg-white/[0.02] font-semibold">
                        <td className="py-2 pr-2 text-white max-md:sticky max-md:left-0 max-md:z-10 max-md:bg-[#11161f]">
                          Total Keseluruhan
                        </td>
                        <td className="whitespace-nowrap px-2 py-2 text-right text-blue-300">
                          {trainTotal.toLocaleString("id-ID")}
                        </td>
                        <td className="whitespace-nowrap px-2 py-2 text-right text-sky-300">
                          {valTotal.toLocaleString("id-ID")}
                        </td>
                        <td className="whitespace-nowrap px-2 py-2 text-right text-emerald-300">
                          {testTotal.toLocaleString("id-ID")}
                        </td>
                        <td className="whitespace-nowrap px-2 py-2 text-right text-white">
                          {grandTotal.toLocaleString("id-ID")}
                        </td>
                        <td className="whitespace-nowrap py-2 pl-2 text-right text-neutral-300">
                          100%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-auto pt-3 text-[12px] leading-relaxed text-neutral-400">
                  Catatan: kelas <strong className="text-neutral-200">D10 (Retak Melintang)</strong>{" "}
                  memiliki jumlah sampel paling sedikit secara alami di RDD2022, sehingga training
                  memakai <em>inverse-frequency class weights</em> &amp; evaluasi utama memakai{" "}
                  <strong className="text-neutral-200">Macro F1-Score</strong>.
                </p>
              </div>

              {/* Right: Dataset Sources, 6 Countries, Preprocessing Specs */}
              <div className="glass-surface no-scrollbar desktop-scroll-pane flex w-full min-w-0 flex-col gap-3 rounded-[22px] border p-4">
                <div>
                  <h3 className="text-[15px] font-semibold text-white">
                    Sumber Dataset &amp; Cakupan Wilayah
                  </h3>
                  <div className="mt-2 space-y-1.5 text-[12.5px] text-neutral-300">
                    <div className="glass-tile flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-white/[0.11] px-3 py-2 sm:flex-nowrap">
                      <div className="min-w-0">
                        <span className="font-semibold text-white">Utama:</span> Kaggle{" "}
                        <code translate="no" className="text-blue-300">
                          aliabdelmenam/rdd-2022
                        </code>
                        <span className="text-neutral-400"> (Street-Level, tanpa China_Drone)</span>
                      </div>
                      {dsStats?.source && (
                        <AdaptiveGlassButton asChild size="sm" material="clear" tint={0.2}>
                          <a href={dsStats.source} target="_blank" rel="noreferrer">
                            Buka Kaggle
                          </a>
                        </AdaptiveGlassButton>
                      )}
                    </div>
                    <div className="glass-tile flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-white/[0.11] px-3 py-2 sm:flex-nowrap">
                      <div className="min-w-0">
                        <span className="font-semibold text-white">Pengayaan:</span> Kaggle{" "}
                        <code translate="no" className="text-blue-300">
                          atulyakumar98/pothole-detection-dataset
                        </code>
                        <span className="text-neutral-400">
                          {" "}
                          (+{totalExternalAdded} citra D40 &amp; Normal, split 70/15/15)
                        </span>
                      </div>
                      {dsStats?.external_source && (
                        <AdaptiveGlassButton asChild size="sm" material="clear" tint={0.2}>
                          <a href={dsStats.external_source} target="_blank" rel="noreferrer">
                            Buka Kaggle
                          </a>
                        </AdaptiveGlassButton>
                      )}
                    </div>
                  </div>
                </div>

                {countryTotals.length > 0 && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-[12.5px]">
                      <span className="font-semibold text-white">
                        Sebaran Negara RDD2022 ({countryTotals.length} Negara)
                      </span>
                      <span className="text-neutral-400">Jumlah Frame Dipindai</span>
                    </div>
                    <div className="space-y-1.5">
                      {countryTotals.map((c) => {
                        const scale = Math.max(0.04, c.count / maxCountryCount);
                        return (
                          <div
                            key={c.code}
                            className="grid grid-cols-[120px_minmax(0,1fr)_54px] items-center gap-2 text-[12.5px]"
                          >
                            <span className="truncate text-neutral-300">{c.label}</span>
                            <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                              <div
                                className="h-full w-full origin-left rounded-full bg-blue-500/80"
                                style={{ transform: `scaleX(${scale})` }}
                              />
                            </div>
                            <span className="text-right font-mono text-neutral-300 tabular-nums">
                              {c.count.toLocaleString("id-ID")}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-auto flex flex-wrap gap-1.5 pt-1 text-[12px] text-neutral-300">
                  <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1">
                    Resolusi: <strong className="text-white">320&times;320 RGB</strong>
                  </span>
                  <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1">
                    Konteks Crop: <strong className="text-white">Padding 40%</strong>
                  </span>
                  <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1">
                    Split: <strong className="text-white">Frame-Level (Anti-Leakage)</strong>
                  </span>
                  <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1">
                    Inferensi: <strong className="text-white">TTA + 3-Model Ensemble</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          activeChart &&
          activeChartSrc && (
            <div className="glass-surface flex min-h-[380px] flex-1 flex-col rounded-[22px] border p-4 sm:p-5">
              <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
                <h2 className="text-[15.5px] font-semibold text-white">{activeChart.title}</h2>
                <AdaptiveGlassButton
                  size="sm"
                  material="clear"
                  tint={0.2}
                  onClick={() => setZoomChart({ src: activeChartSrc, title: activeChart.title })}
                >
                  Perbesar
                </AdaptiveGlassButton>
              </div>
              <div className="relative min-h-[320px] w-full flex-1 overflow-hidden rounded-[14px] border border-white/[0.07] bg-[#090d12]">
                <button
                  type="button"
                  aria-label={`Perbesar grafik ${activeChart.title}`}
                  onClick={() => setZoomChart({ src: activeChartSrc, title: activeChart.title })}
                  className="absolute inset-0 flex size-full cursor-zoom-in items-center justify-center p-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <img
                    src={activeChartSrc}
                    alt={activeChart.title}
                    className="h-full w-full object-contain"
                  />
                </button>
              </div>
            </div>
          )
        )}
      </div>

      {/* Official Liquid Glass Dialog for Chart Inspection */}
      <GlassDialog open={Boolean(zoomChart)} onOpenChange={(open) => !open && setZoomChart(null)}>
        <GlassDialogContent className="w-[min(68rem,calc(100%-2rem))] max-h-[90dvh] overscroll-contain">
          <GlassDialogTitle>{zoomChart?.title || "Grafik Evaluasi"}</GlassDialogTitle>
          <GlassDialogDescription>
            Visualisasi hasil evaluasi ilmiah pada dataset RDD2022 + pengayaan lubang jalan.
          </GlassDialogDescription>
          <div className="min-h-0 overflow-y-auto rounded-[16px] border border-white/10 bg-[#090d12] p-2">
            {zoomChart && (
              <img
                src={zoomChart.src}
                alt={zoomChart.title}
                decoding="async"
                className="mx-auto max-h-[65dvh] w-full object-contain"
              />
            )}
          </div>
          <GlassDialogFooter>
            <GlassDialogClose variant="solid">Tutup</GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  );
}

export default AnalyticsView;
