import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { FlowDiagram } from "@/components/site/teknologi/flow-diagram";
import { UnitExplorerWidget, StepsWidget, ProcessSimulatorWidget } from "@/components/site/teknologi/widgets";
import { StaticUnitSpecs, StaticStepsList } from "@/components/site/teknologi/static-fallbacks";
import { SafetyPanel } from "@/components/site/teknologi/safety-panel";

export const metadata: Metadata = {
  title: "Teknologi",
  description:
    "Desain dan cara kerja prototipe PAPYUS: diagram alur 4 unit, reaktor 3 L, filter tar vertikal, kondensor spiral tertutup, dan kolektor gravitasi.",
};

function SectionHeading({
  badge,
  title,
  desc,
}: {
  badge: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <Badge className="rounded-full bg-g-100 px-3 py-1 text-[11px] font-bold text-g-900">
          {badge}
        </Badge>
        <h2 className="mt-3 text-2xl font-extrabold text-ink md:text-3xl">{title}</h2>
      </div>
      {desc && (
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{desc}</p>
      )}
    </div>
  );
}

/**
 * FR-T1–FR-T6 — Halaman Teknologi (M2).
 */
export default function TeknologiPage() {
  return (
    <>
      <PageHeader
        badge="BAGIAN 05 · DESAIN & CARA KERJA"
        title="Desain & Cara Kerja Prototipe"
        lead="4 unit terintegrasi · 1 aliran uap · output ganda — dari persiapan umpan hingga panen produk."
      />

      {/* FR-T2 — Diagram alur interaktif */}
      <section id="alur" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 md:px-6 md:py-16">
        <SectionHeading
          badge="01 · DIAGRAM ALUR"
          title="Dari daun ke dua produk"
        />
        <Reveal className="mt-6">
          <div className="rounded-3xl border border-line bg-[#FBFCF7] p-4 md:p-6">
            <FlowDiagram />
          </div>
        </Reveal>
      </section>

      {/* Simulator proses — bentuk interaktif referensi, tetap dalam route Teknologi */}
      <section id="simulator" className="scroll-mt-24 border-y border-line bg-[#F7F9F1]">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16">
          <SectionHeading
            badge="SIMULATOR PROSES"
            title="Uji skenario batch secara interaktif"
            desc="Pilih unit pada skema, atur massa umpan dan waktu simulasi 0–45 menit, lalu amati dua keluaran serta indikator tekanan."
          />
          <Reveal className="mt-6">
            <ProcessSimulatorWidget
              fallback={
                <div className="rounded-3xl border border-line bg-card p-5 text-sm leading-relaxed text-ink-2">
                  Batch referensi: 400 g umpan · 45 menit · suhu puncak ±285 °C · tekanan ≤1,5 bar · hasil 113 mL kondensat, 82 g residu padat, 56 g tar, 149 g gas/susut.
                </div>
              }
            />
          </Reveal>
        </div>
      </section>

      {/* FR-T3 (revisi) — Foto prototipe + penanda hotspot, klik → detail */}
      <section id="unit" className="scroll-mt-24 border-y border-line bg-[#F7F9F1]">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16">
          <SectionHeading
            badge="02 · EMPAT UNIT"
            title="Bedah tiap komponen"
            desc="Setiap unit ber-TRL 4: dipakai, diukur, dan diuji pada prototipe 3 L. Klik penanda di foto."
          />
          <Reveal className="mt-6">
            <UnitExplorerWidget fallback={<StaticUnitSpecs />} />
          </Reveal>
        </div>
      </section>

      {/* FR-T4 — Accordion 5 tahap (+ deep-link tahap-1..5) */}
      <section id="operasi" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 md:px-6 md:py-16">
        <SectionHeading
          badge="03 · TAHAP OPERASI"
          title="Lima tahap, satu putaran"
          desc="Ringkasan 5 tahap operasi prototipe — klik untuk membuka tiap tahap."
        />
        <Reveal className="mt-6">
          <StepsWidget fallback={<StaticStepsList />} />
        </Reveal>
      </section>

      {/* FR-T5 — Safety */}
      <section id="keselamatan" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 md:px-6 md:pb-20">
        <SafetyPanel />
      </section>
    </>
  );
}
