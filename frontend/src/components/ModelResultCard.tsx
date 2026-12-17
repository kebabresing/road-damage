import { lazy, memo, Suspense, useState } from "react";

import { AdaptiveGlassButton } from "@/components/AdaptiveGlass";
import { GlassCounter } from "@/components/liquid-glass/glass-counter";
import type { ModelPrediction, SeverityLevel } from "@/types/roadsense";

const ModelDetailDialog = lazy(() => import("@/components/ModelDetailDialog"));

interface ModelResultCardProps {
  prediction: ModelPrediction;
  opacity: number;
  index?: number;
}

const SEVERITY_BADGE: Record<SeverityLevel, string> = {
  safe: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  medium: "border-amber-400/35 bg-amber-500/15 text-amber-300",
  high: "border-orange-400/35 bg-orange-500/15 text-orange-300",
  critical: "border-rose-400/35 bg-rose-500/15 text-rose-300",
};

export const ModelResultCard = memo(function ModelResultCard({
  prediction,
  opacity,
  index = 0,
}: ModelResultCardProps) {
  const [detailOpen, setDetailOpen] = useState(false);

  return (
    <>
      <article
        style={{ animationDelay: `${index * 65}ms` }}
        className="glass-surface animate-card-in desktop-fit-pane flex min-h-0 min-w-0 flex-col gap-2.5 rounded-[24px] border p-3.5 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-white/30 sm:p-4"
      >
        {/* Top Row: Model Name & Inference Latency */}
        <div className="flex shrink-0 items-center justify-between gap-2">
          <span
            translate="no"
            className="inline-flex items-center rounded-[10px] border border-blue-400/35 bg-blue-500/15 px-2.5 py-0.5 text-[13px] font-semibold text-blue-300"
          >
            {prediction.display_name}
          </span>
          <span className="font-mono text-[12.5px] text-neutral-300 tabular-nums">
            {prediction.inference_ms.toFixed(1)} ms
          </span>
        </div>

        {/* Prediction Summary */}
        <div className="flex shrink-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[12px] font-semibold uppercase tracking-[0.03em] ${SEVERITY_BADGE[prediction.severity_level]
                }`}
            >
              Tingkat: {prediction.severity}
            </span>
            <h3 className="mt-1.5 text-[19px] leading-tight font-bold tracking-[-0.02em] text-white">
              {prediction.label_id}
            </h3>
            <p className="mt-0.5 truncate text-[13px] text-neutral-300">
              <span translate="no" className="font-mono font-semibold text-neutral-200">
                {prediction.code}
              </span>{" "}
              &middot; {prediction.label_en}
            </p>
          </div>

          <div className="shrink-0 text-right">
            <div className="text-[12px] font-medium text-neutral-400">Confidence</div>
            <div className="inline-flex items-baseline justify-end text-[23px] leading-tight font-bold text-blue-400 tabular-nums sm:text-[24px]">
              <GlassCounter
                value={Number(prediction.confidence.toFixed(1))}
                format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
              />
              <span>%</span>
            </div>
          </div>
        </div>

        {/* Scientific Grad-CAM Viewport — uncropped 1:1 square, strictly NO blur/filters */}
        <div className="flex min-h-[210px] flex-1 items-center justify-center overflow-hidden rounded-[16px] border border-white/10 bg-[#07090d] p-1 sm:min-h-[230px] xl:min-h-[168px]">
          <div className="relative aspect-square h-full max-w-full">
            <img
              src={prediction.images.original}
              alt={`Citra jalan ${prediction.display_name}`}
              width={320}
              height={320}
              decoding="async"
              className="absolute inset-0 size-full rounded-[12px] object-contain"
            />
            <img
              src={prediction.images.heatmap}
              alt={`Heatmap Grad-CAM ${prediction.display_name}`}
              width={320}
              height={320}
              decoding="async"
              className="absolute inset-0 size-full rounded-[12px] object-contain transition-opacity duration-75"
              style={{ opacity: Math.max(0, Math.min(1, opacity / 100)) }}
            />
          </div>
        </div>

        {/* Class Probability Distribution — compositor-only scaleX bar */}
        <div className="flex shrink-0 flex-col gap-1.5">
          {prediction.probabilities.map((prob) => {
            const isTop = prob.class_name === prediction.predicted_class;
            const scale = Math.max(0, Math.min(1, prob.percent / 100));
            return (
              <div
                key={prob.class_name}
                className="grid grid-cols-[minmax(0,1.3fr)_minmax(48px,0.85fr)_48px] items-center gap-2 text-[12.5px]"
              >
                <span
                  className={`truncate ${isTop ? "font-medium text-white" : "text-neutral-300"}`}
                  title={`${prob.code} · ${prob.label_id}`}
                >
                  <span translate="no" className="font-mono font-semibold text-neutral-100">
                    {prob.code}
                  </span>{" "}
                  &middot; {prob.label_id}
                </span>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full w-full origin-left rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transform: `scaleX(${scale})`,
                      backgroundColor: prob.color,
                    }}
                  />
                </div>
                <span
                  className={`text-right font-mono tabular-nums ${isTop ? "font-semibold text-blue-300" : "text-neutral-400"
                    }`}
                >
                  {prob.percent.toFixed(1)}%
                </span>
              </div>
            );
          })}
        </div>

        {/* Compact Diagnosis Footer + Lazy Full Detail Dialog */}
        <div className="glass-tile shrink-0 rounded-[14px] border border-white/[0.11] px-3 py-2 text-[12.5px] leading-snug text-neutral-300">
          <div className="flex items-start justify-between gap-2">
            <p className="line-clamp-2 flex-1">
              <strong className="text-white">Diagnosis: </strong>
              {prediction.description}
            </p>
            <AdaptiveGlassButton
              size="sm"
              material="clear"
              tint={0.2}
              onClick={() => setDetailOpen(true)}
              aria-label={`Lihat detail diagnosis dan penanganan ${prediction.display_name}`}
              className="shrink-0"
            >
              Detail
            </AdaptiveGlassButton>
          </div>
        </div>
      </article>

      {detailOpen && (
        <Suspense fallback={null}>
          <ModelDetailDialog
            prediction={prediction}
            opacity={opacity}
            open={detailOpen}
            onOpenChange={setDetailOpen}
          />
        </Suspense>
      )}
    </>
  );
});
