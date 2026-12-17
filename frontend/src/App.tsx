import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

import { EnsembleBanner } from "@/components/EnsembleBanner";
import { GradCamControls } from "@/components/GradCamControls";
import { ModelResultCard } from "@/components/ModelResultCard";
import { NavigationDock } from "@/components/NavigationDock";
import { SidebarPanel } from "@/components/SidebarPanel";
import { WelcomeView } from "@/components/WelcomeView";
import type {
  ClassMeta,
  EnsemblePrediction,
  HealthResponse,
  MetaResponse,
  MetricsResponse,
  ModelChoice,
  ModelPrediction,
  PredictResponse,
  SampleItem,
  TabKey,
} from "@/types/roadsense";

const loadAnalyticsView = () => import("@/components/AnalyticsView");
const loadAboutView = () => import("@/components/AboutView");

const AnalyticsView = lazy(loadAnalyticsView);
const AboutView = lazy(loadAboutView);

function getInitialShowWelcome(): boolean {
  if (typeof window === "undefined") return false;
  return !new URLSearchParams(window.location.search).has("tab");
}

function getInitialTab(): TabKey {
  if (typeof window === "undefined") return "inspect";
  const tab = new URLSearchParams(window.location.search).get("tab");
  if (tab === "analytics" || tab === "about" || tab === "inspect") return tab;
  return "inspect";
}

export function App() {
  const [showWelcome, setShowWelcome] = useState<boolean>(getInitialShowWelcome);
  const [activeTab, setActiveTab] = useState<TabKey>(getInitialTab);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [meta, setMeta] = useState<MetaResponse | null>(null);
  const [samples, setSamples] = useState<SampleItem[]>([]);
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [metricsLoading, setMetricsLoading] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedSampleName, setSelectedSampleName] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState<string>("");
  const [modelChoice, setModelChoice] = useState<ModelChoice>("compare");
  const [actionResetKey, setActionResetKey] = useState(0);

  const [opacity, setOpacity] = useState(45);
  const [results, setResults] = useState<ModelPrediction[]>([]);
  const [ensemble, setEnsemble] = useState<EnsemblePrediction | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [alertMessage, setAlertMessage] = useState<{ text: string; isWarning: boolean } | null>(
    null
  );
  const resultsRef = useRef<HTMLDivElement>(null);

  // Sync active tab with URL query param (shareable/refreshable without reload)
  const handleTabChange = useCallback((nextTab: TabKey) => {
    setShowWelcome(false);
    setActiveTab(nextTab);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", nextTab);
      window.history.replaceState(null, "", url.toString());
    }
  }, []);

  const handleShowWelcome = useCallback(() => {
    setShowWelcome(true);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("tab");
      url.searchParams.delete("sub");
      window.history.replaceState(null, "", url.toString());
    }
  }, []);

  const preloadSecondaryTabs = useCallback(() => {
    void loadAnalyticsView();
    void loadAboutView();
  }, []);

  const handlePrepareWorkspace = useCallback(async () => {
    preloadSecondaryTabs();
    if (!health) {
      try {
        const res = await fetch("/api/health");
        if (res.ok) {
          setHealth((await res.json()) as HealthResponse);
        }
      } catch {
        // Proceed into workspace gracefully; status pill reflects connectivity
      }
    }
  }, [health, preloadSecondaryTabs]);

  const handleEnterWorkspace = useCallback(() => {
    handleTabChange("inspect");
  }, [handleTabChange]);

  const handleOpenAnalyticsFromWelcome = useCallback(() => {
    preloadSecondaryTabs();
    handleTabChange("analytics");
  }, [handleTabChange, preloadSecondaryTabs]);

  // Parallel initial bootstrap with AbortController cleanup
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    void Promise.allSettled([
      fetch("/api/health", { signal }).then((r) => r.json() as Promise<HealthResponse>),
      fetch("/api/meta", { signal }).then((r) => r.json() as Promise<MetaResponse>),
      fetch("/api/samples", { signal }).then((r) => r.json() as Promise<{ samples?: SampleItem[] }>),
    ]).then(([healthRes, metaRes, samplesRes]) => {
      if (signal.aborted) return;
      if (healthRes.status === "fulfilled") setHealth(healthRes.value);
      if (metaRes.status === "fulfilled") setMeta(metaRes.value);
      if (samplesRes.status === "fulfilled") setSamples(samplesRes.value.samples || []);
    });

    return () => controller.abort();
  }, []);

  // Load evaluation metrics lazily when Analisis Model tab is opened
  useEffect(() => {
    if (activeTab !== "analytics" || metrics !== null) return;
    const controller = new AbortController();
    setMetricsLoading(true);
    fetch("/api/metrics", { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<MetricsResponse>;
      })
      .then((d) => {
        if (!controller.signal.aborted) setMetrics(d);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        if (!controller.signal.aborted) setMetrics({ available: false, charts: {} });
      })
      .finally(() => {
        if (!controller.signal.aborted) setMetricsLoading(false);
      });

    return () => {
      controller.abort();
      setMetricsLoading(false);
    };
  }, [activeTab, metrics]);

  // Revoke object URL on cleanup
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleSelectFile = useCallback((file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setSelectedSampleName(null);
    setPreviewUrl(objectUrl);
    setPreviewName(file.name);
    setAlertMessage(null);
    setActionResetKey((n) => n + 1);
  }, []);

  const handleSelectSample = useCallback((sample: SampleItem) => {
    setSelectedFile(null);
    setSelectedSampleName(sample.filename);
    setPreviewUrl(sample.url);
    setPreviewName(sample.filename);
    setAlertMessage(null);
    setActionResetKey((n) => n + 1);
  }, []);

  const handleClearInput = useCallback(() => {
    setSelectedFile(null);
    setSelectedSampleName(null);
    setPreviewUrl(null);
    setPreviewName("");
    setAlertMessage(null);
    setActionResetKey((n) => n + 1);
  }, []);

  const handleModelChoiceChange = useCallback((choice: ModelChoice) => {
    setModelChoice(choice);
    setActionResetKey((n) => n + 1);
  }, []);

  const handleRunAnalysis = useCallback(async () => {
    if (!selectedFile && !selectedSampleName) {
      throw new Error("Unggah gambar jalan atau pilih sampel terlebih dahulu.");
    }
    setAlertMessage(null);
    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append("model", modelChoice);
      if (selectedFile) {
        formData.append("image", selectedFile);
      } else if (selectedSampleName) {
        formData.append("sample_name", selectedSampleName);
      }

      const res = await fetch("/api/predict", { method: "POST", body: formData });
      const data = (await res.json()) as PredictResponse & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Gagal menjalankan inferensi pada server.");
      }

      if (data.warnings && data.warnings.length > 0) {
        setAlertMessage({ text: data.warnings.join(" "), isWarning: true });
      }
      setResults(Object.values(data.results || {}));
      setEnsemble(data.ensemble || null);

      if (window.innerWidth < 1024) {
        requestAnimationFrame(() => {
          resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    } finally {
      setIsAnalyzing(false);
    }
  }, [modelChoice, selectedFile, selectedSampleName]);

  const handleActionError = useCallback((err: unknown) => {
    const message =
      err instanceof Error ? err.message : "Gagal terhubung ke server inferensi Flask.";
    setAlertMessage({ text: message, isWarning: false });
  }, []);

  const classNames = meta?.class_names || [];
  const classInfo: Record<string, ClassMeta> = meta?.class_info || {};
  const imgSize = meta?.img_size || 320;

  const gridClass = useMemo(
    () =>
      results.length >= 3
        ? "grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3"
        : results.length === 2
          ? "grid grid-cols-1 gap-3.5 md:grid-cols-2"
          : "grid grid-cols-1 gap-3.5 max-w-xl",
    [results.length]
  );

  const skeletonCount = modelChoice === "compare" ? 3 : 1;
  const skeletonGridClass =
    skeletonCount >= 3
      ? "grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3"
      : "grid grid-cols-1 gap-3.5 max-w-xl";

  if (showWelcome) {
    return (
      <WelcomeView
        health={health}
        classNames={classNames}
        classInfo={classInfo}
        onPrepareWorkspace={handlePrepareWorkspace}
        onEnterWorkspace={handleEnterWorkspace}
        onOpenAnalytics={handleOpenAnalyticsFromWelcome}
      />
    );
  }

  return (
    <div className="desktop-app-shell relative flex min-h-dvh w-full max-w-full flex-col pb-24 md:pb-8">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-white"
      >
        Lewati ke konten utama
      </a>

      {/* Lightweight CSS gradient backdrop (zero live GPU filter blurs) */}
      <div aria-hidden="true" className="ambient-backdrop pointer-events-none fixed inset-0 -z-10" />

      <NavigationDock
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onPreloadSecondaryTabs={preloadSecondaryTabs}
        onShowWelcome={handleShowWelcome}
        health={health}
      />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[1580px] min-w-0 min-h-0 flex-1 flex-col px-3 pt-2.5 sm:px-5"
      >
        <div key={activeTab} className="animate-view-in flex w-full min-w-0 min-h-0 flex-1 flex-col">
          {activeTab === "inspect" && (
            <div className="grid w-full min-w-0 min-h-0 flex-1 grid-cols-1 gap-3.5 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[376px_minmax(0,1fr)] 2xl:grid-cols-[396px_minmax(0,1fr)]">
              <SidebarPanel
                imgSize={imgSize}
                previewUrl={previewUrl}
                previewName={previewName}
                samples={samples}
                selectedSampleName={selectedSampleName}
                modelChoice={modelChoice}
                actionResetKey={actionResetKey}
                alertMessage={alertMessage}
                onSelectFile={handleSelectFile}
                onSelectSample={handleSelectSample}
                onClearInput={handleClearInput}
                onModelChoiceChange={handleModelChoiceChange}
                onRunAnalysis={handleRunAnalysis}
                onActionError={handleActionError}
              />

              <div
                ref={resultsRef}
                className="desktop-fit-pane flex min-h-0 min-w-0 flex-1 scroll-mt-20 flex-col gap-3"
              >
                {isAnalyzing && results.length === 0 ? (
                  <div className="flex min-h-0 flex-1 flex-col gap-3">
                    <h1 className="sr-only">RoadSense — Inspeksi Kerusakan Jalan</h1>
                    <div
                      aria-live="polite"
                      className="glass-surface flex shrink-0 items-center gap-3 rounded-[20px] border border-blue-400/30 px-4 py-2.5 text-[13.5px] text-blue-200 sm:px-5"
                    >
                      <Loader2 className="size-4 shrink-0 animate-spin text-blue-400" />
                      <span>
                        Menjalankan inferensi TTA &amp; peta atensi Grad-CAM pada server…
                      </span>
                    </div>
                    <div className={`${skeletonGridClass} min-h-0 flex-1`}>
                      {Array.from({ length: skeletonCount }).map((_, idx) => (
                        <div
                          key={idx}
                          className="animate-shimmer flex h-full min-h-0 flex-col gap-3 rounded-[22px] border border-white/[0.08] bg-[#121720]/75 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <div className="h-6 w-28 rounded-lg bg-white/[0.08]" />
                            <div className="h-4 w-14 rounded bg-white/[0.06]" />
                          </div>
                          <div className="space-y-2">
                            <div className="h-5 w-24 rounded-full bg-white/[0.07]" />
                            <div className="h-6 w-40 rounded bg-white/[0.08]" />
                          </div>
                          <div className="min-h-[168px] flex-1 rounded-[16px] bg-white/[0.05]" />
                          <div className="space-y-2">
                            <div className="h-3 w-full rounded-full bg-white/[0.06]" />
                            <div className="h-3 w-4/5 rounded-full bg-white/[0.05]" />
                            <div className="h-3 w-3/5 rounded-full bg-white/[0.04]" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : results.length === 0 ? (
                  <section className="glass-surface flex min-h-[340px] flex-1 flex-col overflow-hidden rounded-[22px] border sm:rounded-[24px]">
                    <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#141416] px-4 py-2.5 text-[12.5px]">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-white/[0.08] px-2.5 py-0.5 font-medium text-white">
                          Preview
                        </span>
                        <span className="text-neutral-400">Grad-CAM &amp; Ensemble</span>
                      </div>
                      <span translate="no" className="font-mono text-[12px] text-neutral-400">
                        roadsense-ensemble-v3
                      </span>
                    </div>

                    <div className="sweep-grid-canvas flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
                      <span className="mb-3 inline-flex items-center rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-[12px] font-medium text-blue-400">
                        RDD2022 &middot; 3-Model Soft-Voting Ensemble
                      </span>
                      <h1 className="max-w-lg text-[24px] leading-tight font-semibold tracking-[-0.025em] text-white sm:text-[28px]">
                        Siap Melakukan Inspeksi Permukaan Jalan
                      </h1>
                      <p className="mt-2.5 max-w-md text-[14px] leading-relaxed text-neutral-400">
                        Unggah foto jalan atau pilih sampel di panel kiri, lalu tekan{" "}
                        <strong className="font-medium text-white">Analisis Kerusakan</strong>{" "}
                        untuk menjalankan klasifikasi TTA dan peta atensi{" "}
                        <span translate="no" className="text-neutral-200">
                          Grad-CAM
                        </span>
                        .
                      </p>

                      {classNames.length > 0 && (
                        <div className="mt-6 flex max-w-xl flex-wrap items-center justify-center gap-2">
                          {classNames.map((cname) => {
                            const info = classInfo[cname];
                            if (!info) return null;
                            return (
                              <div
                                key={cname}
                                className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-[#161618]/90 px-3 py-1.5 text-[12.5px] text-neutral-200"
                              >
                                <span
                                  translate="no"
                                  className="font-mono text-[11.5px] font-bold"
                                  style={{ color: info.color }}
                                >
                                  {info.code}
                                </span>
                                <span>{info.label_id}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </section>
                ) : (
                  <>
                    <h1 className="sr-only">RoadSense — Hasil Inspeksi &amp; Grad-CAM</h1>
                    {isAnalyzing && (
                      <div
                        aria-live="polite"
                        className="glass-surface flex shrink-0 items-center gap-2.5 rounded-[18px] border border-blue-400/30 px-4 py-2 text-[13px] text-blue-200"
                      >
                        <Loader2 className="size-4 shrink-0 animate-spin text-blue-400" />
                        <span>Memperbarui inferensi TTA &amp; Grad-CAM…</span>
                      </div>
                    )}

                    <div
                      className={`flex min-h-0 flex-1 flex-col gap-3 transition-opacity duration-200 ${isAnalyzing ? "pointer-events-none opacity-60" : "opacity-100"
                        }`}
                    >
                      <GradCamControls opacity={opacity} onOpacityChange={setOpacity} />

                      {ensemble && results.length >= 2 && (
                        <EnsembleBanner
                          ensemble={ensemble}
                          results={results}
                          classInfo={classInfo}
                        />
                      )}

                      <div className={`${gridClass} min-h-0 flex-1`}>
                        {results.map((item, idx) => (
                          <ModelResultCard
                            key={item.model_name}
                            index={idx}
                            prediction={item}
                            opacity={opacity}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <Suspense
              fallback={
                <div className="glass-surface rounded-[22px] border border-white/[0.09] p-8 text-center text-[14px] text-neutral-300">
                  Memuat tampilan Analisis Model…
                </div>
              }
            >
              <AnalyticsView metrics={metrics} loading={metricsLoading} classInfo={classInfo} />
            </Suspense>
          )}

          {activeTab === "about" && (
            <Suspense
              fallback={
                <div className="glass-surface rounded-[22px] border border-white/[0.09] p-8 text-center text-[14px] text-neutral-300">
                  Memuat ringkasan proyek…
                </div>
              }
            >
              <AboutView classNames={classNames} classInfo={classInfo} />
            </Suspense>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
