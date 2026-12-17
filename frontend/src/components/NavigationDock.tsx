import { memo, useEffect, useState } from "react";

import roadsenseIcon from "@/assets/roadsense-icon.webp";
import { AdaptiveGlassTabs } from "@/components/AdaptiveGlass";
import type { HealthResponse, TabKey } from "@/types/roadsense";

interface NavigationDockProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  onPreloadSecondaryTabs?: () => void;
  onShowWelcome?: () => void;
  health: HealthResponse | null;
}

function useIsDesktopNav(): boolean {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

export const NavigationDock = memo(function NavigationDock({
  activeTab,
  onTabChange,
  onPreloadSecondaryTabs,
  onShowWelcome,
  health,
}: NavigationDockProps) {
  const isDesktop = useIsDesktopNav();
  const models = health ? Object.values(health.models) : [];
  const totalCount = models.length;
  const loadedCount = models.filter((m) => m.loaded).length;
  const allReady = totalCount > 0 && loadedCount === totalCount;
  const deviceLabel = health?.device ? health.device.toUpperCase() : "INIT";

  return (
    <>
      <header className="sticky top-2 z-40 shrink-0 px-3 pt-2.5 sm:px-5 lg:static">
        <div className="glass-dock mx-auto flex w-full max-w-[1580px] min-w-0 items-center justify-between gap-2 rounded-[22px] border px-3 py-2 sm:gap-3 sm:rounded-[24px] sm:px-4">
          {/* Brand (click to return to Welcome Page) */}
          <button
            type="button"
            onClick={onShowWelcome}
            title="Kembali ke halaman pembuka RoadSense"
            className="group flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl text-left transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:gap-3"
          >
            <img
              src={roadsenseIcon}
              alt="Logo RoadSense"
              width={36}
              height={36}
              decoding="async"
              className="size-9 shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(59,130,246,0.3)] transition-transform duration-150 group-hover:scale-[1.04]"
            />
            <div className="min-w-0">
              <div
                translate="no"
                className="truncate text-[16px] font-semibold tracking-[-0.015em] text-white"
              >
                RoadSense
              </div>
              <div className="hidden truncate text-[12px] text-neutral-400 xl:block">
                RDD2022 Pavement Inspection &amp; Explainable AI
              </div>
            </div>
          </button>

          {/* Desktop/Tablet Liquid Glass Navigation Dock (single mounted instance) */}
          {isDesktop && (
            <div
              className="shrink-0"
              onMouseEnter={onPreloadSecondaryTabs}
              onFocus={onPreloadSecondaryTabs}
            >
              <AdaptiveGlassTabs
                aria-label="Navigasi Utama"
                size="md"
                value={activeTab}
                onValueChange={onTabChange}
                highlightClassName="glass-lens-pill"
                className="border border-white/[0.08] bg-[#161618]"
                options={[
                  {
                    value: "inspect",
                    label: (
                      <>
                        <span className="hidden lg:inline">Inspeksi &amp; Grad-CAM</span>
                        <span className="lg:hidden">Inspeksi</span>
                      </>
                    ),
                  },
                  {
                    value: "analytics",
                    label: (
                      <>
                        <span className="hidden lg:inline">Analisis Model</span>
                        <span className="lg:hidden">Analisis</span>
                      </>
                    ),
                  },
                  {
                    value: "about",
                    label: (
                      <>
                        <span className="hidden lg:inline">Tentang Proyek</span>
                        <span className="lg:hidden">Proyek</span>
                      </>
                    ),
                  },
                ]}
              />
            </div>
          )}

          {/* Model Readiness & CUDA Pill */}
          <div
            aria-live="polite"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.09] bg-[#161618] px-3 py-1.5 text-[12px] font-medium text-neutral-200 sm:text-[12.5px]"
            title={health ? `Device: ${deviceLabel}` : "Memeriksa status backend"}
          >
            <span
              aria-hidden="true"
              className={`size-2 shrink-0 rounded-full ${!health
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
                  {loadedCount}/{totalCount}
                  <span className="hidden sm:inline"> Model</span> &middot;{" "}
                  <span translate="no">{deviceLabel}</span>
                </>
              ) : (
                "Bobot Belum Dimuat"
              )}
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Native iOS-style Floating Bottom Tab Bar (mounted only < 768px) */}
      {!isDesktop && (
        <nav
          aria-label="Navigasi Mobile"
          onTouchStart={onPreloadSecondaryTabs}
          className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3"
        >
          <AdaptiveGlassTabs
            aria-label="Navigasi Utama Mobile"
            size="md"
            value={activeTab}
            onValueChange={onTabChange}
            highlightClassName="glass-lens-pill"
            className="glass-dock border border-white/15"
            options={[
              { value: "inspect", label: "Inspeksi" },
              { value: "analytics", label: "Analisis" },
              { value: "about", label: "Proyek" },
            ]}
          />
        </nav>
      )}
    </>
  );
});
