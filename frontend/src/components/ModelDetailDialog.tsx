import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";
import type { ModelPrediction } from "@/types/roadsense";

interface ModelDetailDialogProps {
  prediction: ModelPrediction;
  opacity: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ModelDetailDialog({
  prediction,
  opacity,
  open,
  onOpenChange,
}: ModelDetailDialogProps) {
  return (
    <GlassDialog open={open} onOpenChange={onOpenChange}>
      <GlassDialogContent className="w-[min(42rem,calc(100%-2rem))] max-h-[90dvh] overscroll-contain">
        <GlassDialogTitle>
          <span translate="no">{prediction.display_name}</span> &mdash; {prediction.label_id} (
          <span translate="no">{prediction.code}</span>)
        </GlassDialogTitle>
        <GlassDialogDescription>
          Confidence {prediction.confidence.toFixed(1)}% &middot; Tingkat Prioritas{" "}
          {prediction.severity} &middot; Latensi {prediction.inference_ms.toFixed(1)} ms
        </GlassDialogDescription>
        <div className="min-h-0 space-y-4 overflow-y-auto pr-1">
          <div className="mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-[16px] border border-white/10 bg-[#07090d]">
            <div className="relative size-full">
              <img
                src={prediction.images.original}
                alt={`Citra jalan ${prediction.display_name}`}
                width={320}
                height={320}
                decoding="async"
                className="absolute inset-0 size-full object-contain"
              />
              <img
                src={prediction.images.heatmap}
                alt={`Heatmap Grad-CAM ${prediction.display_name}`}
                width={320}
                height={320}
                decoding="async"
                className="absolute inset-0 size-full object-contain"
                style={{ opacity: Math.max(0, Math.min(1, opacity / 100)) }}
              />
            </div>
          </div>

          <div className="space-y-3 rounded-[16px] border border-white/[0.09] bg-white/[0.03] p-4 text-[14px] leading-relaxed text-neutral-200">
            <p>
              <strong className="text-white">Diagnosis: </strong>
              {prediction.description}
            </p>
            <p>
              <strong className="text-white">Rekomendasi Penanganan: </strong>
              {prediction.recommendation}
            </p>
          </div>
        </div>
        <GlassDialogFooter>
          <GlassDialogClose variant="solid">Tutup</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  );
}
