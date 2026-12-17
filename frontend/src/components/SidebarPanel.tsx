import { memo, useRef, useState, type DragEvent } from "react";
import { Upload } from "lucide-react";

import {
  AdaptiveGlassActionButton,
  AdaptiveGlassButton,
  AdaptiveGlassTabs,
} from "@/components/AdaptiveGlass";
import type { GlassActionSweep } from "@/components/liquid-glass/glass-action-button";
import type { ModelChoice, SampleItem } from "@/types/roadsense";

interface SidebarPanelProps {
  imgSize: number;
  previewUrl: string | null;
  previewName: string;
  samples: SampleItem[];
  selectedSampleName: string | null;
  modelChoice: ModelChoice;
  actionResetKey: number;
  alertMessage: { text: string; isWarning: boolean } | null;
  onSelectFile: (file: File) => void;
  onSelectSample: (sample: SampleItem) => void;
  onClearInput: () => void;
  onModelChoiceChange: (choice: ModelChoice) => void;
  onRunAnalysis: () => Promise<void>;
  analysisSweep?: boolean | GlassActionSweep;
  onActionError: (error: unknown) => void;
}

export const SidebarPanel = memo(function SidebarPanel({
  imgSize,
  previewUrl,
  previewName,
  samples,
  selectedSampleName,
  modelChoice,
  actionResetKey,
  alertMessage,
  onSelectFile,
  onSelectSample,
  onClearInput,
  onModelChoiceChange,
  onRunAnalysis,
  analysisSweep,
  onActionError,
}: SidebarPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) onSelectFile(file);
  };

  return (
    <aside className="glass-surface no-scrollbar desktop-scroll-pane flex w-full min-w-0 flex-col gap-3 rounded-[24px] border p-3.5 sm:rounded-[28px] sm:p-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[15.5px] font-semibold tracking-[-0.01em] text-white">
          Input Citra Jalan
        </h2>
        <span
          translate="no"
          className="shrink-0 rounded-full border border-white/[0.09] bg-white/[0.05] px-2.5 py-0.5 font-mono text-[12px] font-medium text-neutral-300 tabular-nums"
        >
          {imgSize}&times;{imgSize}{" "}
          <span className="hidden sm:inline">RGB &middot; </span>TTA
        </span>
      </div>

      {/* Upload Dropzone / Raw Image Preview */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        aria-label="Pilih file foto permukaan jalan"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onSelectFile(f);
        }}
      />

      {!previewUrl ? (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex w-full cursor-pointer flex-col items-center gap-2 rounded-[16px] border border-dashed px-4 py-4 text-center transition-[transform,border-color,background-color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${isDragging
            ? "scale-[1.01] border-blue-500/80 bg-blue-500/10"
            : "border-white/[0.12] bg-[#161618] hover:border-white/25 hover:bg-[#1a1a1d]"
            }`}
        >
          <div
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-xl border border-white/[0.10] bg-white/[0.04] text-neutral-200"
          >
            <Upload className="size-4" />
          </div>
          <p className="text-[13.5px] font-medium text-neutral-100">
            Tarik gambar ke sini atau klik untuk memilih
          </p>
          <p className="text-[12.5px] text-neutral-400">
            Mendukung JPG, PNG, WEBP (maks. 10&nbsp;MB)
          </p>
        </button>
      ) : (
        <div
          key={previewUrl}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`animate-view-in rounded-[18px] border p-2.5 transition-[border-color,background-color] duration-200 ${isDragging ? "border-blue-400/75 bg-blue-500/10" : "border-white/[0.09] bg-black/30"
            }`}
        >
          {/* Raw unmodified road photo preview (no blur/filter) */}
          <img
            src={previewUrl}
            alt="Pratinjau citra jalan"
            width={320}
            height={156}
            decoding="async"
            className="h-[132px] w-full rounded-[12px] object-cover sm:h-[144px] xl:h-[156px]"
          />
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="truncate text-[12.5px] font-medium text-neutral-300" title={previewName}>
              {previewName}
            </span>
            <AdaptiveGlassButton
              size="sm"
              material="clear"
              tint={0.2}
              className="shrink-0"
              onClick={() => {
                if (fileInputRef.current) fileInputRef.current.value = "";
                onClearInput();
                fileInputRef.current?.click();
              }}
            >
              Ganti
            </AdaptiveGlassButton>
          </div>
        </div>
      )}

      {/* Test Set Samples */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[13px] font-semibold tracking-[0.01em] text-neutral-300">
            Sampel Test Set ({samples.length})
          </span>
          <span className="text-[12px] text-neutral-400">
            <span className="sm:hidden">Geser &rarr;</span>
            <span className="hidden sm:inline">5 Kelas</span>
          </span>
        </div>

        {samples.length === 0 ? (
          <div className="rounded-[16px] border border-white/[0.07] bg-white/[0.02] p-3 text-[13px] text-neutral-400">
            Memuat daftar sampel…
          </div>
        ) : (
          <div className="no-scrollbar flex w-full min-w-0 max-w-full snap-x snap-mandatory gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0">
            {samples.map((s) => {
              const active = selectedSampleName === s.filename;
              return (
                <button
                  key={s.filename}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectSample(s)}
                  className={`group flex min-h-[44px] w-[164px] shrink-0 cursor-pointer snap-start items-center gap-2 rounded-[12px] border p-1.5 text-left transition-[transform,border-color,background-color,box-shadow] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:w-auto ${active
                    ? "glass-btn-accent"
                    : "border-white/[0.08] bg-[#161618] hover:border-white/[0.18] hover:bg-[#1a1a1e]"
                    }`}
                >
                  <img
                    src={s.thumb_url || s.url}
                    alt={`${s.code} ${s.label}`}
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="size-8 shrink-0 rounded-[8px] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span
                      translate="no"
                      className={`block font-mono text-[12px] leading-tight font-semibold ${active ? "text-blue-300" : "text-blue-400"
                        }`}
                    >
                      {s.code}
                    </span>
                    <span className="block truncate text-[12px] leading-tight text-neutral-200">
                      {s.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Model Selection (Vertical Liquid Glass Segmented Control) */}
      <div>
        <div className="mb-1.5 text-[13px] font-semibold tracking-[0.01em] text-neutral-300">
          Mode Inferensi Model
        </div>
        <AdaptiveGlassTabs
          aria-label="Mode Inferensi Model"
          orientation="vertical"
          size="md"
          value={modelChoice}
          onValueChange={onModelChoiceChange}
          highlightClassName="glass-lens-pill"
          className="w-full border border-white/[0.08] bg-[#161618]"
          options={[
            { value: "compare", label: "Bandingkan Semua" },
            {
              value: "efficientnet_v2_s",
              label: <span translate="no">EfficientNetV2-S</span>,
            },
            { value: "resnet50", label: <span translate="no">ResNet50</span> },
            { value: "convnext_tiny", label: <span translate="no">ConvNeXt-Tiny</span> },
          ]}
        />
      </div>

      {/* Primary Action Button (Official GlassActionButton + Sweep, /docs/sweep white pill + droplet) */}
      <div className="mt-auto pt-1">
        <AdaptiveGlassActionButton
          resetKey={actionResetKey}
          size="lg"
          material="tinted"
          sweep={analysisSweep}
          disabled={!previewUrl}
          pendingLabel="Menganalisis…"
          successLabel="Analisis Selesai"
          errorLabel="Analisis Gagal — Coba Lagi"
          onAction={onRunAnalysis}
          onActionError={onActionError}
          className="w-full bg-white font-semibold text-neutral-950"
        >
          Analisis Kerusakan
        </AdaptiveGlassActionButton>
      </div>

      {/* Semantic Error / Warning Banner */}
      {alertMessage && (
        <div
          role="alert"
          aria-live="polite"
          className={`rounded-[16px] border px-3.5 py-2.5 text-[12.5px] leading-snug ${alertMessage.isWarning
            ? "border-blue-400/35 bg-blue-500/12 text-blue-200"
            : "border-rose-400/35 bg-rose-500/12 text-rose-200"
            }`}
        >
          <span>{alertMessage.text}</span>
        </div>
      )}
    </aside>
  );
});
