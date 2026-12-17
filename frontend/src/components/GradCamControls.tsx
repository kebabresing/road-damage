import { memo } from "react";

import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { AdaptiveGlassTabs } from "@/components/AdaptiveGlass";

interface GradCamControlsProps {
  opacity: number;
  onOpacityChange: (value: number) => void;
}

type ViewPreset = "asli" | "overlay" | "heatmap";

export const GradCamControls = memo(function GradCamControls({
  opacity,
  onOpacityChange,
}: GradCamControlsProps) {
  const activePreset: ViewPreset | null =
    opacity === 0 ? "asli" : opacity === 100 ? "heatmap" : opacity === 45 ? "overlay" : null;

  const handlePresetChange = (preset: ViewPreset) => {
    if (preset === "asli") onOpacityChange(0);
    else if (preset === "overlay") onOpacityChange(45);
    else onOpacityChange(100);
  };

  return (
    <div className="glass-dock animate-view-in shrink-0 rounded-[22px] border px-4 py-2.5 sm:px-5">
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <h2 className="text-[14.5px] font-semibold text-white">
            Kontrol Visualisasi <span translate="no">Grad-CAM</span>
          </h2>
          <p className="hidden text-[12.5px] text-neutral-400 xl:block">
            Atur opasitas peta atensi konvolusi secara real-time di atas citra jalan asli.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 lg:justify-end">
          <AdaptiveGlassTabs
            aria-label="Mode Tampilan Grad-CAM"
            size="md"
            value={activePreset}
            onValueChange={handlePresetChange}
            highlightClassName="glass-lens-pill"
            className="self-start border border-white/[0.10] bg-white/[0.04] sm:self-auto"
            options={[
              { value: "asli", label: "Asli" },
              { value: "overlay", label: "Overlay" },
              { value: "heatmap", label: "Heatmap" },
            ]}
          />

          <div className="w-full min-w-0 sm:w-52 md:w-56">
            <RangeSlider
              label="Opasitas"
              color="#3b82f6"
              theme="dark"
              size="sm"
              min={0}
              max={100}
              step={1}
              value={opacity}
              onChange={onOpacityChange}
              showValue
            />
          </div>
        </div>
      </div>
    </div>
  );
});
