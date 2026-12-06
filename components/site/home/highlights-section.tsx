import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/site/reveal";
import { AnimatedNumber } from "@/components/site/animated-number";

const HIGHLIGHTS = [
  {
    label: "Kondensat per batch",
    from: 0,
    to: 113,
    suffix: " mL",
    caption: "400 g daun pepaya → asam piroligneat (28,25%) · pH 3,42",
    chip: "TDS 22,6 ppm",
  },
  {
    label: "Residu padat terpanen",
    from: 0,
    to: 82,
    suffix: " g",
    caption: "Fraksi padat 20,5% — potensi aditif alas kandang (Tahap 2)",
    chip: "20,5% rendemen",
  },
  {
    label: "Mortalitas Oxya hyla / 48 jam",
    from: 0,
    to: 72,
    suffix: "%",
    caption: "Konsentrasi 30% pada bioassay 400 ekor (4 perlakuan × 100)",
    chip: "69,9% Abbott",
  },
];

/**
 * FR-B4 — §4 Sorotan data: kartu signature (angka kuning di hijau tua).
 */
export function HighlightsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge className="rounded-full bg-y-500 px-3 py-1 text-[11px] font-bold text-[#3A2C02]">
            03 · SOROTAN DATA
          </Badge>
          <h2 className="mt-3 text-2xl font-extrabold text-ink md:text-3xl">
            Angka-angka dari laboratorium
          </h2>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {HIGHLIGHTS.map((h, i) => (
          <Reveal key={h.label} delayMs={i * 90}>
            <div className="flex h-full flex-col rounded-3xl bg-g-900 p-7 text-white shadow-[0_14px_34px_rgba(20,88,58,0.25)] transition-transform hover:-translate-y-1">
              <p className="text-[11px] font-bold tracking-[0.14em] text-g-300 uppercase">
                {h.label}
              </p>
              <div className="mt-3 text-5xl font-black tabular-nums text-y-500">
                <AnimatedNumber from={h.from} to={h.to} suffix={h.suffix} duration={1.8} delay={150} />
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#DDF5D0]">
                {h.caption}
              </p>
              <span className="mt-4 w-fit rounded-full bg-y-500 px-3 py-1 text-xs font-black text-[#3A2C02]">
                {h.chip}
              </span>
            </div>
          </Reveal>
        ))}
      </div>

    </section>
  );
}
