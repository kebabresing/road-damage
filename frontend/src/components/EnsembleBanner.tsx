import { memo } from "react";

import { GlassCounter } from "@/components/liquid-glass/glass-counter";
import type {
  ClassMeta,
  EnsemblePrediction,
  ModelPrediction,
  SeverityLevel,
} from "@/types/roadsense";

interface EnsembleBannerProps {
  ensemble: EnsemblePrediction;
  results: ModelPrediction[];
  classInfo: Record<string, ClassMeta>;
}

const SEVERITY_STYLES: Record<SeverityLevel, string> = {
  safe: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  medium: "border-amber-400/35 bg-amber-500/15 text-amber-300",
  high: "border-orange-400/35 bg-orange-500/15 text-orange-300",
  critical: "border-rose-400/35 bg-rose-500/15 text-rose-300",
};

export const EnsembleBanner = memo(function EnsembleBanner({
  ensemble,
  results,
  classInfo,
}: EnsembleBannerProps) {
  const agreeCount = results.filter((r) => r.predicted_class === ensemble.predicted_class).length;
  const totalCount = results.length;
  const meta = classInfo[ensemble.predicted_class];

  return (
    <section
      aria-label="Keputusan Ensemble"
      aria-live="polite"
      className={`glass-surface animate-card-in shrink-0 rounded-[22px] border px-4 py-3 transition-colors duration-300 sm:px-5 sm:py-3.5 ${ensemble.agreement
        ? "border-emerald-400/40 bg-emerald-500/[0.10]"
        : "border-blue-400/45 bg-blue-500/[0.12]"
        }`}
    >
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[12px] font-semibold text-neutral-200">
              {ensemble.agreement
                ? `Konsensus Penuh (${totalCount}/${totalCount} Model Sepakat)`
                : `Soft-Voting Ensemble (${agreeCount}/${totalCount} Mayoritas)`}
            </span>

            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[12px] font-semibold uppercase tracking-[0.04em] ${SEVERITY_STYLES[ensemble.severity_level]
                }`}
            >
              Prioritas: {ensemble.severity}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-baseline gap-2 sm:gap-2.5">
            <h3 className="text-[20px] font-bold tracking-[-0.02em] text-white sm:text-[22px]">
              {ensemble.label_id}
            </h3>
            <span
              translate="no"
              className="rounded-md border border-blue-400/25 bg-blue-500/12 px-2 py-0.5 font-mono text-[12.5px] font-semibold text-blue-300"
            >
              {ensemble.code}
            </span>
            <span className="text-[13.5px] text-neutral-300">{ensemble.label_en}</span>
          </div>

          {!ensemble.agreement && (
            <p className="mt-1 text-[12.5px] text-neutral-300">
              Suara per model:{" "}
              {results
                .map((r) => `${r.display_name} -> ${r.code} (${r.confidence.toFixed(1)}%)`)
                .join(" · ")}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-white/10 pt-2.5 md:flex-col md:items-end md:border-t-0 md:pt-0">
          <span className="text-[12px] font-medium uppercase tracking-[0.05em] text-neutral-300">
            Confidence Ensemble
          </span>
          <span className="inline-flex items-baseline text-[26px] leading-none font-bold tracking-[-0.03em] text-blue-400 tabular-nums sm:text-[28px]">
            <GlassCounter
              value={Number(ensemble.confidence.toFixed(1))}
              format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
            />
            <span>%</span>
          </span>
        </div>
      </div>

      {meta?.recommendation && (
        <div
          className="mt-2.5 rounded-[14px] border border-white/[0.08] bg-black/25 px-3 py-2 text-[13px] leading-snug text-neutral-200 lg:line-clamp-2"
          title={meta.recommendation}
        >
          <span className="font-semibold text-white">Rekomendasi Penanganan: </span>
          <span>{meta.recommendation}</span>
        </div>
      )}
    </section>
  );
});
