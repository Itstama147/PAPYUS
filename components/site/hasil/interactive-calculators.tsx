"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { DropletIcon, FlaskConicalIcon, InfoIcon } from "lucide-react";

const BATCH = [
  { label: "Kondensat", fraction: 0.2825, unit: "mL", digits: 1 },
  { label: "Residu padat", fraction: 0.205, unit: "g", digits: 1 },
  { label: "Tar tertahan", fraction: 0.14, unit: "g", digits: 1 },
  { label: "Gas & susut", fraction: 0.3725, unit: "g", digits: 1 },
] as const;

const fmt = (value: number, digits = 0) =>
  new Intl.NumberFormat("id-ID", { maximumFractionDigits: digits }).format(value);

function ResultTile({ label, value, unit, tone = "green" }: { label: string; value: string; unit?: string; tone?: "green" | "mint" | "sun" | "cream" }) {
  const tones = {
    green: "border-[#B9D9CB] bg-[#E0EEE8] text-[#14583A]",
    mint: "border-[#B7DED1] bg-[#E0F0E8] text-[#14583A]",
    sun: "border-[#D7E8B2] bg-[#F7FAE9] text-[#14583A]",
    cream: "border-[#D0DDC9] bg-[#EAF0E4] text-[#213B34]",
  };
  return (
    <div className={`min-w-0 rounded-xl border p-4 transition-transform duration-200 hover:-translate-y-0.5 ${tones[tone]}`}>
      <p className="text-[10px] font-black tracking-wide text-[#5B7167] uppercase">{label}</p>
      <p className="mt-2 break-words font-mono text-xl font-black tabular-nums md:text-2xl" aria-live="polite">
        {value}{unit && <span className="ml-1 text-sm">{unit}</span>}
      </p>
    </div>
  );
}

function MixVisual({ total, pure, water }: { total: number; pure: number; water: number }) {
  // Keep a little headspace in the drawing; the two liquid bands still show their exact ratio.
  const fillHeight = 84;
  const pureHeight = total > 0 ? pure / total * fillHeight : 0;
  const waterHeight = total > 0 ? water / total * fillHeight : 0;
  return (
    <div className="flex min-h-[190px] items-center justify-center gap-5 rounded-2xl bg-white/65 px-4 py-3 sm:gap-7">
      <div className="relative h-44 w-[100px] shrink-0 overflow-hidden rounded-b-[18px] border-2 border-[#213B34] bg-[#F1F6EF] shadow-inner" role="img" aria-label={`Komposisi campuran ${fmt(pure)} mililiter kondensat dan ${fmt(water)} mililiter air pelarut dari total ${fmt(total)} mililiter`}>
        <div className="absolute inset-x-0 bottom-0 flex flex-col-reverse overflow-hidden rounded-b-[15px]" style={{ height: `${fillHeight}%` }}>
          <div className="bg-[#1B6B50]" style={{ height: `${pureHeight / fillHeight * 100}%` }} />
          <div className="bg-[#9BC7B6]" style={{ height: `${waterHeight / fillHeight * 100}%` }} />
        </div>
        <div className="absolute inset-x-3 top-4 border-t border-white/60" />
      </div>
      <div className="min-w-0 space-y-3 text-[11px] text-[#53685F]">
        <p className="font-extrabold text-[#243B35]">Komposisi larutan</p>
        <div>
          <p className="flex items-center gap-2"><span className="size-2.5 shrink-0 rounded-sm bg-[#1B6B50]" />Kondensat PAPYUS</p>
          <p className="ml-[18px] mt-0.5 font-mono font-bold text-[#203D33]">{fmt(pure)} mL</p>
        </div>
        <div>
          <p className="flex items-center gap-2"><span className="size-2.5 shrink-0 rounded-sm bg-[#9BC7B6]" />Air pelarut</p>
          <p className="ml-[18px] mt-0.5 font-mono font-bold text-[#203D33]">{fmt(water)} mL</p>
        </div>
        <p className="border-t border-[#D8E3DA] pt-2 font-mono text-[10px]">Total: {fmt(total)} mL</p>
      </div>
    </div>
  );
}

export function InteractiveCalculators() {
  const [tab, setTab] = useState<"yield" | "dilution">("yield");
  const [mass, setMass] = useState(400);
  const [volume, setVolume] = useState(1000);
  const [concentration, setConcentration] = useState(30);
  const results = useMemo(() => BATCH.map((item) => ({
    ...item,
    output: mass * item.fraction,
  })), [mass]);
  const pure = volume * concentration / 100;
  const water = volume - pure;
  const equivalentFeed = pure / 0.2825;
  const cycles = Math.ceil(equivalentFeed / 400);

  return (
    <div className="overflow-hidden rounded-3xl border border-[#D7E2D8] bg-white shadow-[0_16px_42px_rgba(20,88,58,0.10)]">
      <div className="grid grid-cols-2 bg-[#E7EFE3]" role="tablist" aria-label="Jenis kalkulator">
        <button id="calc-yield-tab" type="button" role="tab" aria-selected={tab === "yield"} aria-controls="calc-yield-panel" onClick={() => setTab("yield")} className={`flex min-h-[54px] items-center justify-center gap-2 border-b-2 px-3 py-3 text-center text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-g-700 sm:text-sm ${tab === "yield" ? "border-g-900 bg-white text-g-900" : "border-transparent text-[#60736A] hover:bg-white/60"}`}>
          <DropletIcon className="size-4" aria-hidden />Kalkulator Yield Biomassa
        </button>
        <button id="calc-dilution-tab" type="button" role="tab" aria-selected={tab === "dilution"} aria-controls="calc-dilution-panel" onClick={() => setTab("dilution")} className={`flex min-h-[54px] items-center justify-center gap-2 border-b-2 px-3 py-3 text-center text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-g-700 sm:text-sm ${tab === "dilution" ? "border-g-900 bg-white text-g-900" : "border-transparent text-[#60736A] hover:bg-white/60"}`}>
          <FlaskConicalIcon className="size-4" aria-hidden />Kalkulator Dosis Semprot
        </button>
      </div>

      {tab === "yield" ? (
        <div id="calc-yield-panel" role="tabpanel" aria-labelledby="calc-yield-tab" className="calc-panel-enter grid gap-6 p-5 md:grid-cols-[0.75fr_1.25fr] md:p-7">
          <div>
            <label htmlFor="calc-feed-mass" className="block text-sm font-bold text-ink">Massa umpan kering</label>
            <div className="mt-2 flex items-center gap-2">
              <input id="calc-feed-mass" type="number" min="100" max="4000" step="50" value={mass} onChange={(e) => setMass(Math.max(100, Math.min(4000, Number(e.target.value) || 100)))} className="min-h-12 w-full rounded-xl border border-line bg-[#FAFAF4] px-3 font-mono text-lg font-bold tabular-nums text-g-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-g-700" />
              <span className="font-mono text-sm font-bold text-muted-foreground">g</span>
            </div>
            <input aria-label="Atur massa umpan dengan slider" type="range" min="100" max="4000" step="50" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="mt-4 w-full accent-[#14583A]" />
            <div className="mt-1 flex justify-between text-[11px] text-muted-foreground"><span>100 g</span><span>4.000 g</span></div>
            <p className="mt-4 rounded-xl border border-[#A97A0B]/20 bg-y-100/70 p-3 text-xs leading-relaxed text-ink-2">Basis terukur: batch 400 g. Selain 400 g, hasil adalah ekstrapolasi proporsional sederhana; kinerja batch berbeda belum teruji.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {results.map((item) => <ResultTile key={item.label} label={item.label} value={fmt(item.output, item.digits)} unit={item.unit} />)}
            <p className="col-span-2 text-xs leading-relaxed text-muted-foreground">Rasio perhitungan berasal dari batch referensi: 28,25% kondensat, 20,5% residu padat, 14% tar, dan 37,25% gas/susut.</p>
          </div>
        </div>
      ) : (
        <div id="calc-dilution-panel" role="tabpanel" aria-labelledby="calc-dilution-tab" className="calc-panel-enter p-4 sm:p-6 md:p-8">
          <div className="grid gap-7 md:grid-cols-[0.95fr_1.05fr] md:gap-8">
            <div className="space-y-5">
              <fieldset>
                <legend className="text-[11px] font-black tracking-wide text-[#5B7167] uppercase">Target konsentrasi perlakuan</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[10, 20, 30].map((value, index) => (
                    <button key={value} type="button" aria-pressed={concentration === value} onClick={() => setConcentration(value)} className={`min-h-[54px] rounded-lg border px-2 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-g-700 ${concentration === value ? "border-g-900 bg-g-900 text-white shadow-sm" : "border-[#D2DFD4] bg-[#F6F8F2] text-[#244236] hover:bg-g-100"}`}>
                      <span className="block text-[11px] font-extrabold">PAPYUS {String.fromCharCode(65 + index)} — {value}%</span>
                      <span className={`mt-1 block text-[9px] ${concentration === value ? "text-[#DDF5D0]" : "text-[#697B70]"}`}>{value === 30 ? "Konsentrasi uji" : "Simulasi campuran"}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="calc-total-volume" className="block text-[11px] font-black tracking-wide text-[#5B7167] uppercase">Total volume larutan semprot</label>
                <div className="mt-2 flex items-center gap-2">
                  <input id="calc-total-volume" type="number" min="100" max="20000" step="100" value={volume} onChange={(e) => setVolume(Math.max(100, Math.min(20000, Number(e.target.value) || 100)))} className="min-h-10 w-full max-w-[220px] rounded-lg border border-[#D2DFD4] bg-[#F6F8F2] px-3 font-mono text-sm font-bold tabular-nums text-[#203D33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-g-700" />
                  <span className="font-mono text-xs font-bold text-[#52645B]">mL</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2" aria-label="Pilihan volume cepat">
                  {[1000, 5000, 16000].map((v) => <button key={v} type="button" onClick={() => setVolume(v)} className="min-h-9 rounded-full border border-dashed border-[#D2DFD4] px-3 text-[10px] font-bold text-[#52645B] transition-colors hover:border-g-700 hover:bg-g-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-g-700">{fmt(v / 1000)} L{v === 16000 ? " · tangki gendong" : ""}</button>)}
                </div>
              </div>

              <p className="flex gap-2 rounded-r-xl border-l-[3px] border-[#A6D85A] bg-[#E8F0E3] p-3 text-[10px] leading-relaxed text-[#5D7166]">
                <InfoIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                <span>Ini simulasi perbandingan volume, bukan rekomendasi dosis atau instruksi aplikasi lapangan. Yield bahan baku dihitung dari batch acuan 400 g.</span>
              </p>
            </div>

            <div className="space-y-3">
              <MixVisual total={volume} pure={pure} water={water} />
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <ResultTile label="Kondensat PAPYUS" value={fmt(pure)} unit="mL" tone="green" />
                <ResultTile label="Volume air pelarut" value={fmt(water)} unit="mL" tone="mint" />
                <ResultTile label="Daun kering setara · estimasi" value={`≈ ${fmt(equivalentFeed)}`} unit="g" tone="sun" />
                <ResultTile label="Setara batch 400 g · estimasi" value={`≈ ${fmt(cycles)}`} unit="batch" tone="cream" />
                <ResultTile label="Mortalitas bioassay · 30% · 48 jam" value="72%" tone="sun" />
                <ResultTile label="Koreksi Abbott · 30% · 48 jam" value="69,9%" tone="green" />
              </div>
              <p className="text-[10px] leading-relaxed text-[#63766B]">Hasil bioassay 72% dan koreksi Abbott 69,9% adalah data uji pada konsentrasi 30% (n = 400), bukan prediksi performa larutan atau klaim aplikasi lapangan.</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#C9DED0] bg-gradient-to-r from-[#F4F7EE] to-[#E4EFE8] p-4 sm:flex-row sm:items-center sm:px-5">
            <div className="flex h-[112px] w-[112px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#D4E1D6] bg-white">
              <Image src="/images/papyus-sample-spray-v2.png?v=2" alt="Foto kemasan botol sampel formulasi semprot 50 mL" width={900} height={900} className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0">
              <span className="inline-flex rounded-md bg-g-900 px-3 py-1 text-[9px] font-black tracking-wide text-white uppercase">Sampel formulasi · 50 mL</span>
              <h4 className="mt-2 text-sm font-extrabold text-[#203D33]">Sampel formulasi sudah jadi dan diuji</h4>
              <p className="mt-1 max-w-3xl text-[11px] leading-relaxed text-[#5D7166]">Foto kemasan sampel produk. Kalkulator di atas membantu menghitung perbandingan volume campuran; hasil skenario bukan pengganti formulasi sampel maupun protokol uji yang telah dilakukan.</p>
              <div className="mt-2 flex flex-wrap gap-1.5 text-[9px] font-semibold text-[#40594C]">
                <span className="rounded-full border border-[#C9D8C9] px-2.5 py-1">Sampel formulasi jadi</span>
                <span className="rounded-full border border-[#C9D8C9] px-2.5 py-1">Sudah diuji</span>
                <span className="rounded-full border border-[#C9D8C9] px-2.5 py-1">Kemasan 50 mL</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
