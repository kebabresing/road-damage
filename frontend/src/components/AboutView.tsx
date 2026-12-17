import type { ClassMeta, SeverityLevel } from "@/types/roadsense";

interface AboutViewProps {
  classNames: string[];
  classInfo: Record<string, ClassMeta>;
}

const SEV_BADGE: Record<SeverityLevel, string> = {
  safe: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  medium: "border-amber-400/35 bg-amber-500/15 text-amber-300",
  high: "border-orange-400/35 bg-orange-500/15 text-orange-300",
  critical: "border-rose-400/35 bg-rose-500/15 text-rose-300",
};

export function AboutView({ classNames, classInfo }: AboutViewProps) {
  return (
    <div className="grid w-full min-w-0 min-h-0 flex-1 grid-cols-1 gap-3.5 lg:grid-cols-2">
      {/* Methodology Card */}
      <section className="glass-surface no-scrollbar desktop-scroll-pane flex min-w-0 flex-col rounded-[24px] border p-5 sm:p-6">
        <h1 className="text-[17px] font-semibold text-white">Ringkasan Proyek</h1>

        <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-300">
          <strong translate="no" className="text-white">
            RoadSense
          </strong>{" "}
          adalah aplikasi inspeksi perkerasan jalan berbasis AI yang mengklasifikasikan jenis
          kerusakan jalan pada resolusi <code translate="no">320&times;320</code> dengan
          membandingkan tiga arsitektur Deep Learning (
          <strong translate="no" className="text-white">
            EfficientNetV2-S
          </strong>
          ,{" "}
          <strong translate="no" className="text-white">
            ResNet50
          </strong>
          , dan{" "}
          <strong translate="no" className="text-white">
            ConvNeXt-Tiny
          </strong>
          ), dilengkapi <strong className="text-white">Test-Time Augmentation (TTA)</strong>,{" "}
          <strong className="text-white">3-Model Soft-Voting Ensemble</strong>, serta transparansi
          visual{" "}
          <strong translate="no" className="text-white">
            Grad-CAM
          </strong>
          .
        </p>

        <h2 className="mt-4 text-[14.5px] font-semibold text-white">
          Metodologi &amp; Pencegahan Data Leakage
        </h2>

        <ul className="mt-2.5 list-disc space-y-2 pl-4 text-[13.5px] leading-relaxed text-neutral-300">
          <li>
            <strong className="text-white">Dataset Utama:</strong> Kaggle{" "}
            <code translate="no">aliabdelmenam/rdd-2022</code> disaring khusus sudut pandang{" "}
            <em>street-level</em> (mengecualikan citra udara{" "}
            <code translate="no">China_Drone</code>).
          </li>
          <li>
            <strong className="text-white">Pengayaan Dunia Nyata:</strong> Ditambah dataset lubang
            jalan <code translate="no">atulyakumar98/pothole-detection-dataset</code> (dibagi
            deterministik 70/15/15 ke <code translate="no">D40_pothole</code> dan{" "}
            <code translate="no">Normal</code>) untuk ketangguhan pada lubang aspal berair.
          </li>
          <li>
            <strong className="text-white">Konversi Deteksi ke Klasifikasi:</strong> Setiap kotak
            kerusakan (<code translate="no">&ge; 48&times;48 px</code>) dipotong dengan padding
            konteks 40% setelah pengacakan deterministik lintas negara, ditambah crop perkerasan
            utuh (<code translate="no">Normal</code>).
          </li>
          <li>
            <strong className="text-white">Bebas Data Leakage:</strong> Split{" "}
            <code translate="no">train / val / test</code> dipertahankan ketat di{" "}
            <strong>level foto asli</strong> sehingga potongan dari foto yang sama tidak pernah
            tercampur lintas split.
          </li>
          <li>
            <strong className="text-white">Penanganan Imbalance &amp; Ensemble:</strong>{" "}
            Menggunakan <em>inverse-frequency class weights</em>, <em>label smoothing</em>, seleksi
            berbasis <strong>Macro F1-Score</strong>, TTA (<em>Original + Horizontal Flip</em>),
            serta <strong>3-Model Soft-Voting Ensemble</strong>.
          </li>
        </ul>

        <div className="mt-auto pt-4">
          <div className="rounded-[16px] border border-blue-400/25 bg-blue-500/[0.08] p-3.5 text-[13px] leading-relaxed text-neutral-300">
            Catatan cakupan geografis: dataset RDD2022 berasal dari Jepang, Norwegia, India,
            Tiongkok, Amerika Serikat, dan Ceko. Performa pada foto jalan lokal Indonesia dapat
            bervariasi karena perbedaan tekstur aspal dan pencahayaan.
          </div>
        </div>
      </section>

      {/* Taxonomy Card */}
      <section className="glass-surface no-scrollbar desktop-scroll-pane flex min-w-0 flex-col rounded-[24px] border p-5 sm:p-6">
        <h2 className="text-[17px] font-semibold text-white">Taksonomi 5 Kelas Target</h2>

        <div className="mt-3.5 flex flex-col gap-2.5">
          {classNames.map((cname) => {
            const info = classInfo[cname];
            if (!info) return null;
            return (
              <div
                key={cname}
                className="glass-tile rounded-[16px] border border-white/[0.11] p-3.5 transition-colors duration-200 hover:border-white/25"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    translate="no"
                    className="rounded-md border px-2 py-0.5 font-mono text-[12px] font-bold"
                    style={{ borderColor: info.color, color: info.color }}
                  >
                    {info.code}
                  </span>
                  <strong className="text-[14.5px] text-white">{info.label_id}</strong>
                  <span className="text-[13px] text-neutral-400">({info.label_en})</span>
                  <span
                    className={`ml-auto rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] ${
                      SEV_BADGE[info.severity_level]
                    }`}
                  >
                    {info.severity}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-300">
                  {info.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default AboutView;
