import { memo, useMemo } from "react";

import roadsenseIcon from "@/assets/roadsense-icon.webp";
import { AdaptiveGlassActionButton, AdaptiveGlassButton } from "@/components/AdaptiveGlass";
import type { ClassMeta, HealthResponse } from "@/types/roadsense";

interface WelcomeViewProps {
  health: HealthResponse | null;
  classNames: string[];
  classInfo: Record<string, ClassMeta>;
  onPrepareWorkspace: () => Promise<void>;
  onEnterWorkspace: () => void;
  onOpenAnalytics: () => void;
}

const DEFAULT_CLASSES: Array<{ code: string; label: string; color: string }> = [
  { code: "D00", label: "Retak Memanjang", color: "#eab308" },
  { code: "D10", label: "Retak Melintang", color: "#f59e0b" },
  { code: "D20", label: "Retak Buaya", color: "#f97316" },
  { code: "D40", label: "Lubang Jalan", color: "#ef4444" },
  { code: "Normal", label: "Jalan Baik", color: "#22c55e" },
];

export const WelcomeView = memo(function WelcomeView({
  health,
  classNames,
  classInfo,
  onPrepareWorkspace,
  onEnterWorkspace,
  onOpenAnalytics,
}: WelcomeViewProps) {
  const models = health ? Object.values(health.models) : [];
  const totalCount = models.length;
  const loadedCount = models.filter((m) => m.loaded).length;
  const allReady = totalCount > 0 && loadedCount === totalCount;
  const deviceLabel = health?.device ? health.device.toUpperCase() : "INIT";

  const enterSweep = useMemo(
    () => ({
      from: "center" as const,
      colors: ["#1d4ed8", "#3b82f6", "#38bdf8", "#e0f2fe"] as const,
      tune: {
        gather: 520,
        snap: 320,
        run: 1150,
        release: 650,
      },
      change: onEnterWorkspace,
    }),
    [onEnterWorkspace]
  );

  const classesToRender =
    classNames.length > 0
      ? classNames
          .map((cname) => {
            const info = classInfo[cname];
            return info
              ? { code: info.code, label: info.label_id, color: info.color }
              : null;
          })
          .filter((x): x is { code: string; label: string; color: string } => x !== null)
      : DEFAULT_CLASSES;

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-clip bg-[#09090b] text-white">
      {/* Subtle architectural micro-grid + breathing ambient vignette */}
      <div
        aria-hidden="true"
        className="welcome-grid-bg pointer-events-none fixed inset-0 -z-0"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1580px] items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="flex items-center gap-2.5">
          <img
            src={roadsenseIcon}
            alt="Logo RoadSense"
            width={40}
            height={40}
            decoding="async"
            className="size-10 shrink-0 object-contain drop-shadow-[0_2px_10px_rgba(59,130,246,0.35)]"
          />
          <div>
            <div
              translate="no"
              className="text-[15.5px] font-semibold tracking-[-0.015em] text-white"
            >
              RoadSense
            </div>
            <div className="hidden text-[12px] text-neutral-400 sm:block">
              RDD2022 Pavement Inspection &amp; Explainable AI
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div
            aria-live="polite"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.09] bg-[#141416]/90 px-3 py-1.5 text-[12px] font-medium text-neutral-200"
          >
            <span
              aria-hidden="true"
              className={`size-2 shrink-0 rounded-full ${
                !health
                  ? "bg-neutral-500"
                  : allReady
                    ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.65)]"
                    : "bg-blue-400"
              }`}
            />
            <span className="tabular-nums">
              {!health ? (
                "Memeriksa…"
              ) : loadedCount > 0 ? (
                <>
                  {loadedCount}/{totalCount} Model &middot;{" "}
                  <span translate="no">{deviceLabel}</span>
                </>
              ) : (
                "Bobot Belum Dimuat"
              )}
            </span>
          </div>
        </div>
      </header>

      {/* Centerpiece Hero Stage */}
      <main
        id="main-content"
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 py-10 text-center"
      >
        <div
          className="welcome-stagger welcome-marquee-pill inline-flex w-[min(420px,calc(100vw-2.5rem))] items-center overflow-hidden rounded-full border border-blue-500/30 bg-blue-500/10 py-1 text-[12.5px] font-medium text-blue-300"
          style={{ animationDelay: "40ms" }}
        >
          <div className="welcome-marquee-mask w-full overflow-hidden">
            <div className="welcome-marquee-track">
              <div className="flex shrink-0 items-center gap-2.5 pr-2.5 whitespace-nowrap">
                <span>UAP Machine Learning</span>
                <span aria-hidden="true" className="text-blue-400/50">
                  &middot;
                </span>
                <span translate="no">RDD2022 &amp; Grad-CAM</span>
                <span aria-hidden="true" className="text-blue-400/50">
                  &middot;
                </span>
                <span translate="no" className="font-semibold text-blue-200">
                  Akhmad Zamri Ardani
                </span>
                <span aria-hidden="true" className="text-blue-400/50">
                  &middot;
                </span>
                <span translate="no" className="font-mono text-[12px] text-blue-200 tabular-nums">
                  NIM 202310370311406
                </span>
                <span aria-hidden="true" className="text-blue-400/50">
                  &middot;
                </span>
              </div>
              <div
                aria-hidden="true"
                className="welcome-marquee-dup flex shrink-0 items-center gap-2.5 pr-2.5 whitespace-nowrap"
              >
                <span>UAP Machine Learning</span>
                <span className="text-blue-400/50">&middot;</span>
                <span translate="no">RDD2022 &amp; Grad-CAM</span>
                <span className="text-blue-400/50">&middot;</span>
                <span translate="no" className="font-semibold text-blue-200">
                  Akhmad Zamri Ardani
                </span>
                <span className="text-blue-400/50">&middot;</span>
                <span translate="no" className="font-mono text-[12px] text-blue-200 tabular-nums">
                  NIM 202310370311406
                </span>
                <span className="text-blue-400/50">&middot;</span>
              </div>
            </div>
          </div>
        </div>

        <h1
          className="welcome-stagger mt-5 text-[42px] leading-[1.06] font-bold tracking-[-0.035em] text-white sm:text-[58px] lg:text-[64px]"
          style={{ animationDelay: "110ms" }}
        >
          RoadSense
        </h1>

        <p
          className="welcome-stagger mt-3.5 max-w-xl text-[15px] leading-relaxed text-neutral-300 sm:text-[17px]"
          style={{ animationDelay: "180ms" }}
        >
          Klasifikasi kerusakan permukaan jalan aspal otomatis dengan{" "}
          <span className="font-medium text-white">3-Model Soft-Voting Ensemble</span> (
          <span translate="no">EfficientNetV2-S</span>,{" "}
          <span translate="no">ResNet50</span>, <span translate="no">ConvNeXt-Tiny</span>) dan
          visualisasi <span translate="no" className="font-medium text-white">Grad-CAM</span>{" "}
          real-time.
        </p>

        {/* Hero Liquid Glass Action Button + Sweep Transition */}
        <div
          className="welcome-stagger mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "260ms" }}
        >
          <AdaptiveGlassActionButton
            size="lg"
            material="tinted"
            sweep={enterSweep}
            pendingLabel="Membuka Pengujian…"
            successLabel="Siap Menguji"
            onAction={onPrepareWorkspace}
            className="bg-white font-semibold text-neutral-950"
          >
            Mulai Pengujian
          </AdaptiveGlassActionButton>

          <AdaptiveGlassButton
            size="lg"
            material="clear"
            tint={0.2}
            onClick={onOpenAnalytics}
          >
            Lihat Analisis Model
          </AdaptiveGlassButton>
        </div>

        <p
          className="welcome-stagger mt-3.5 text-[12.5px] text-neutral-400"
          style={{ animationDelay: "320ms" }}
        >
          Klik <strong className="font-medium text-neutral-200">Mulai Pengujian</strong> untuk
          masuk ke ruang inspeksi citra jalan &amp; peta atensi Grad-CAM.
        </p>

        {/* Compact Real Specs Strip */}
        <div
          className="welcome-stagger mt-9 grid w-full max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-3"
          style={{ animationDelay: "380ms" }}
        >
          <div className="rounded-[18px] border border-white/[0.08] bg-[#111113]/90 px-4 py-3 text-left">
            <div className="text-[12px] font-medium text-neutral-400">Ensemble Test Accuracy</div>
            <div className="mt-0.5 text-[22px] font-bold tracking-[-0.02em] text-blue-400 tabular-nums">
              91.63%
            </div>
            <div className="text-[12px] text-neutral-400">Macro F1 91.15% &middot; TTA</div>
          </div>
          <div className="rounded-[18px] border border-white/[0.08] bg-[#111113]/90 px-4 py-3 text-left">
            <div className="text-[12px] font-medium text-neutral-400">Total Dataset Real</div>
            <div className="mt-0.5 text-[22px] font-bold tracking-[-0.02em] text-white tabular-nums">
              25.059
            </div>
            <div className="text-[12px] text-neutral-400">6 Negara RDD2022 + Pothole</div>
          </div>
          <div className="rounded-[18px] border border-white/[0.08] bg-[#111113]/90 px-4 py-3 text-left">
            <div className="text-[12px] font-medium text-neutral-400">Arsitektur Backbone</div>
            <div className="mt-0.5 text-[22px] font-bold tracking-[-0.02em] text-white tabular-nums">
              3 Model
            </div>
            <div className="text-[12px] text-neutral-400">320&times;320 RGB &middot; Grad-CAM</div>
          </div>
        </div>
      </main>

      {/* Bottom 5-Class Taxonomy Strip */}
      <footer
        className="welcome-stagger relative z-10 mx-auto flex w-full max-w-[1580px] flex-wrap items-center justify-center gap-2 px-4 pb-6"
        style={{ animationDelay: "440ms" }}
      >
        {classesToRender.map((item) => (
          <div
            key={item.code}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111113]/90 px-3 py-1 text-[12px] text-neutral-300"
          >
            <span
              translate="no"
              className="font-mono text-[11.5px] font-bold"
              style={{ color: item.color }}
            >
              {item.code}
            </span>
            <span>{item.label}</span>
          </div>
        ))}
      </footer>
    </div>
  );
});
