"use client";

import { useState } from "react";
import { AlertTriangleIcon, GaugeIcon, RotateCcwIcon } from "lucide-react";

const UNITS = [
  {
    title: "Reaktor pirolisis",
    short: "Reaktor",
    detail: "Tempat umpan daun pepaya diproses. Acuan satu batch: 400 g, 45 menit, suhu puncak sekitar 285 °C, dan tekanan tidak lebih dari 1,5 bar.",
    chips: ["400 g / batch", "45 menit", "±285 °C", "≤1,5 bar"],
  },
  {
    title: "Filter tar",
    short: "Filter tar",
    detail: "Memisahkan fraksi tar sebelum aliran uap mencapai koil kondensor. Pada batch acuan, massa tar tertahan adalah 56 g.",
    chips: ["56 g tar tertahan", "Aliran uap", "Unit 2 dari 4"],
  },
  {
    title: "Kondensor spiral",
    short: "Kondensor",
    detail: "Koil spiral mendinginkan uap menggunakan air sirkulasi tertutup. Rancangan acuan memakai 8,0 L air dan pompa 12 V.",
    chips: ["Koil spiral", "8,0 L air", "Pompa 12 V"],
  },
  {
    title: "Tangki koleksi",
    short: "Kolektor",
    detail: "Kondensat terkumpul secara gravitasi. Hasil ukur batch acuan: 113 mL kondensat serta 82 g residu padat.",
    chips: ["113 mL kondensat", "82 g residu padat", "Koleksi gravitasi"],
  },
] as const;

const format = (value: number, digits = 1) =>
  new Intl.NumberFormat("id-ID", { maximumFractionDigits: digits }).format(value);

function EquipmentDiagram({ selected, outputRatio, onSelect }: { selected: number; outputRatio: number; onSelect: (index: number) => void }) {
  const nodes = [
    { x: 72, title: "① REAKTOR", sub: "400 g · ±285 °C", kind: "reactor" },
    { x: 316, title: "② FILTER TAR", sub: "56 g tertahan", kind: "filter" },
    { x: 560, title: "③ KONDENSOR", sub: "8,0 L · 12 V", kind: "condenser" },
    { x: 823, title: "④ KOLEKTOR", sub: "113 mL kondensat", kind: "collector" },
  ] as const;

  return (
    <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#082E24] p-3 md:p-5">
      <svg viewBox="0 0 1020 390" className="hidden h-auto w-full md:block" role="group" aria-label="Skema interaktif empat unit PAPYUS">
        <defs>
          <linearGradient id="sim-vessel" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#5CC46A" stopOpacity=".86" />
            <stop offset="1" stopColor="#14583A" />
          </linearGradient>
          <linearGradient id="sim-water" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#9CC7B6" stopOpacity=".75" />
            <stop offset="1" stopColor="#1B6B50" stopOpacity=".22" />
          </linearGradient>
          <filter id="sim-glow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="9" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <marker id="sim-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 10 5 0 10Z" fill="#A6E38E" />
          </marker>
          <clipPath id="sim-tank-clip"><rect x="828" y="178" width="128" height="106" rx="12" /></clipPath>
        </defs>
        <g opacity=".16" fill="#5CC46A">
          <circle cx="100" cy="58" r="2" /><circle cx="380" cy="58" r="2" /><circle cx="655" cy="58" r="2" /><circle cx="945" cy="58" r="2" />
          <circle cx="100" cy="338" r="2" /><circle cx="380" cy="338" r="2" /><circle cx="655" cy="338" r="2" /><circle cx="945" cy="338" r="2" />
        </g>
        {/* Piping remains visible; moving dashed accents show simulated flow. */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M210 220H316M454 220H560M698 220H828" stroke="#306653" strokeWidth="11" />
          <path d="M210 220H316M454 220H560M698 220H828" className={outputRatio > 0 ? "process-flow-line" : ""} stroke={outputRatio > 0 ? "#A6E38E" : "#507363"} strokeWidth="4" strokeDasharray="9 12" markerEnd="url(#sim-arrow)" />
          <path d="M633 150V94H892V178M892 284V324H633V292" stroke="#126B62" strokeWidth="8" />
          <path d="M633 150V94H892V178M892 284V324H633V292" className="process-coolant-line" stroke="#25A69A" strokeWidth="3" strokeDasharray="8 13" />
        </g>
        <text x="445" y="78" fill="#65C8B4" fontSize="12" fontWeight="700" textAnchor="middle">LOOP AIR PENDINGIN · SIRKULASI TERTUTUP</text>
        {nodes.map((node, i) => {
          const active = selected === i;
          return (
            <g key={node.kind} role="button" tabIndex={0} aria-label={`Pilih ${node.title}`} aria-pressed={active} onClick={() => onSelect(i)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(i); } }} className="cursor-pointer outline-none" onFocus={() => onSelect(i)}>
              <rect x={node.x} y="151" width="138" height="140" rx="22" fill={active ? "#15583F" : "#103D31"} stroke={active ? "#FFD93D" : "#39705A"} strokeWidth={active ? "2.5" : "1.5"} filter={active ? "url(#sim-glow)" : undefined} />
              {node.kind === "reactor" && <g>
                <rect x="105" y="184" width="72" height="73" rx="14" fill="url(#sim-vessel)" stroke="#A6E38E" strokeWidth="2" />
                <path d="M99 189h84M121 178v-9h39v9" stroke="#A6E38E" strokeWidth="5" strokeLinecap="round" />
                <circle cx="181" cy="187" r="17" fill="#082E24" stroke="#FFD93D" strokeWidth="3" />
                <path d="m181 187-7-8" stroke="#FFD93D" strokeWidth="2" strokeLinecap="round" />
                <circle cx="181" cy="187" r="3" fill="#FFD93D" />
                <path d="M118 263q23 9 47 0" stroke="#FFD93D" strokeWidth="4" strokeLinecap="round" />
              </g>}
              {node.kind === "filter" && <g>
                <rect x="349" y="173" width="70" height="96" rx="22" fill="#164C3A" stroke="#A6E38E" strokeWidth="2" />
                {[0,1,2,3].map((j) => <path key={j} d={`M357 ${194+j*17}l10-8 10 8 10-8 10 8 10-8 8 8`} fill="none" stroke="#DDF5D0" strokeWidth="2" opacity=".78" />)}
                <text x="384" y="258" textAnchor="middle" fill="#FFD93D" fontSize="11" fontWeight="700">TAR</text>
              </g>}
              {node.kind === "condenser" && <g>
                <rect x="585" y="170" width="86" height="101" rx="17" fill="#15483B" stroke="#9CC7B6" strokeWidth="2" />
                <path d="M629 184c-30 9 30 17 0 27s30 18 0 28 30 18 0 28" fill="none" stroke="#FFD93D" strokeWidth="5" strokeLinecap="round" />
                <path d="M578 165h102M578 276h102" stroke="#9CC7B6" strokeWidth="3" />
              </g>}
              {node.kind === "collector" && <g>
                <rect x="828" y="178" width="128" height="106" rx="12" fill="#0C3027" stroke="#9CC7B6" strokeWidth="2" />
                <g clipPath="url(#sim-tank-clip)"><rect x="828" y={284 - Math.min(100, Math.max(0, outputRatio * 100)) * .86} width="128" height={Math.min(100, Math.max(0, outputRatio * 100)) * .86} fill="url(#sim-water)" /></g>
                <path d="M840 202h15M840 222h10M840 242h15M840 262h10" stroke="#9CC7B6" strokeWidth="2" opacity=".75" />
                <text x="892" y="218" textAnchor="middle" fill="#DDF5D0" fontSize="11" fontWeight="700">{format(113 * outputRatio, 0)} mL</text>
              </g>}
              <text x={node.x + 69} y="316" textAnchor="middle" fill={active ? "#FFD93D" : "#9CC7B6"} fontSize="12" fontWeight="800">{node.title}</text>
              <text x={node.x + 69} y="336" textAnchor="middle" fill="#AEBEB4" fontSize="10">{node.sub}</text>
              <rect x={node.x} y="151" width="138" height="140" rx="22" fill="transparent" />
            </g>
          );
        })}
        <g>
          <rect x="845" y="55" width="94" height="47" rx="14" fill="#105343" stroke="#25A69A" strokeWidth="2" />
          <text x="892" y="76" textAnchor="middle" fill="#DDF5D0" fontSize="11" fontWeight="800">RESERVOIR</text>
          <text x="892" y="92" textAnchor="middle" fill="#9CC7B6" fontSize="10">8,0 L · POMPA 12 V</text>
        </g>
        <text x="510" y="373" textAnchor="middle" fill="#AEBEB4" fontSize="10">Pilih unit pada skema atau tombol tahap untuk membaca detail</text>
      </svg>

      {/* Compact, readable stack on phones instead of shrinking the full schematic. */}
      <ol className="grid gap-2 md:hidden" aria-label="Skema PAPYUS empat tahap">
        {UNITS.map((unit, index) => (
          <li key={unit.short} className="flex items-center gap-3">
            <button type="button" aria-pressed={selected === index} onClick={() => onSelect(index)} className={`flex min-h-14 flex-1 items-center gap-3 rounded-2xl border px-3 text-left transition-colors ${selected === index ? "border-[#FFD93D] bg-g-900 text-white" : "border-white/15 bg-white/5 text-[#DDF5D0]"}`}>
              <span className={`grid size-8 shrink-0 place-items-center rounded-xl text-xs font-black ${selected === index ? "bg-y-500 text-[#151A17]" : "bg-g-700 text-white"}`}>{index + 1}</span>
              <span className="min-w-0 flex-1"><span className="block text-sm font-extrabold">{unit.short}</span><span className="block truncate text-[11px] text-[#AFC8BA]">{unit.chips[0]}</span></span>
              {index < UNITS.length - 1 && <span aria-hidden className="text-y-500">↓</span>}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ProcessSimulator() {
  const [selected, setSelected] = useState(0);
  const [feed, setFeed] = useState(400);
  const [elapsed, setElapsed] = useState(45);
  const [pressure, setPressure] = useState(0.8);
  const progress = elapsed / 45 * 100;
  const ratio = feed / 400 * progress / 100;
  const atLimit = pressure >= 1.5;

  return (
    <div className="overflow-hidden rounded-3xl bg-[#0F4C3A] p-4 text-[#F2F7F0] shadow-[0_18px_48px_rgba(10,51,42,0.2)] md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black tracking-[0.14em] text-y-500 uppercase">Simulator interaktif</p>
          <h3 className="mt-2 text-xl font-extrabold text-white md:text-2xl">Empat unit · satu siklus PAPYUS</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#C9DDD2]">Pilih komponen pada skema, geser durasi simulasi, dan amati bagaimana aliran serta keluaran divisualisasikan.</p>
        </div>
        <button type="button" onClick={() => { setSelected(0); setFeed(400); setElapsed(45); setPressure(0.8); }} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-3.5 text-xs font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-y-500">
          <RotateCcwIcon className="size-3.5" aria-hidden /> Atur ulang
        </button>
      </div>

      <div className="mt-5"><EquipmentDiagram selected={selected} outputRatio={ratio} onSelect={setSelected} /></div>

      <section className="mt-5" aria-labelledby="sim-output-title">
        <div className="mb-3 flex items-center gap-3 text-center">
          <span className="h-px flex-1 bg-white/15" />
          <h4 id="sim-output-title" className="text-[11px] font-black tracking-[0.14em] text-y-500 uppercase">Dari kolektor · dua bio-produk</h4>
          <span className="h-px flex-1 bg-white/15" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <article className="rounded-2xl border border-[#5CC46A]/40 bg-gradient-to-br from-[#14583A] to-[#103D31] p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><p className="text-[10px] font-black tracking-[0.14em] text-[#A6E38E] uppercase">Output cair · riset bioassay</p><h5 className="mt-1 text-base font-extrabold text-white">Kondensat asam piroligneat</h5></div>
              <p className="font-mono text-2xl font-black tabular-nums text-y-300">{format(113 * ratio)} <span className="text-xs">mL</span></p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#D4E3D9]">Batch acuan: rendemen 28,25% · pH 3,42 · TDS 22,6 ppm. Bioassay pada konsentrasi 30% mencatat 72% mortalitas dalam 48 jam (69,9% Abbott; n=400).</p>
            <span className="mt-3 inline-flex rounded-full border border-[#A6E38E]/30 bg-[#A6E38E]/10 px-3 py-1 text-[10px] font-bold text-[#DDF5D0]">Calon bio-insektisida HPT · indikasi awal</span>
          </article>
          <article className="rounded-2xl border border-[#FFD93D]/40 bg-gradient-to-br from-[#1B6B50] to-[#123F31] p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><p className="text-[10px] font-black tracking-[0.14em] text-y-300 uppercase">Output padat · co-product</p><h5 className="mt-1 text-base font-extrabold text-white">Residu padat / biochar</h5></div>
              <p className="font-mono text-2xl font-black tabular-nums text-y-300">{format(82 * ratio)} <span className="text-xs">g</span></p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#D4E3D9]">Batch acuan: rendemen 20,5% (82 g). Memiliki potensi sebagai aditif alas kandang; manfaat aplikatifnya masih perlu divalidasi.</p>
            <span className="mt-3 inline-flex rounded-full border border-[#FFD93D]/30 bg-y-500/10 px-3 py-1 text-[10px] font-bold text-y-300">Potensi ekonomi sirkular · validasi lanjutan</span>
          </article>
        </div>
        <p className="mt-2 text-[10px] leading-relaxed text-[#AFC8BA]">Produk samping batch acuan: 56 g tar tertahan dan 149 g gas/susut. Nilai selain titik batch terukur adalah ekstrapolasi visual.</p>
      </section>

      <div className="mt-4 flex flex-wrap items-start gap-2" role="group" aria-label="Pilih tahap simulasi">
        {UNITS.map((unit, index) => (
          <button key={unit.short} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} style={{ flex: "1 1 10rem" }} className={`flex min-h-11 items-center self-start rounded-xl border px-3 py-2 text-left text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-y-500 ${selected === index ? "border-[#FFD93D] bg-[#1B6B50] text-white" : "border-white/15 bg-white/5 text-[#DDF5D0] hover:bg-white/10"}`}>
            <span className={`mr-2 inline-grid size-5 place-items-center rounded-md ${selected === index ? "bg-y-500 text-[#151A17]" : "bg-g-700 text-white"}`}>{index + 1}</span>{unit.short}
          </button>
        ))}
      </div>

      <div key={selected} className="simulator-panel mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]" aria-live="polite">
        <div className="rounded-2xl border border-white/15 bg-white/[0.045] p-4 md:p-5">
          <p className="text-xs font-black tracking-wider text-y-500 uppercase">Tahap {selected + 1} · {UNITS[selected].title}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#D4E3D9]">{UNITS[selected].detail}</p>
          <div className="mt-3 flex flex-wrap gap-2">{UNITS[selected].chips.map((chip) => <span key={chip} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-bold text-[#DDF5D0]">{chip}</span>)}</div>
        </div>

        <div className="space-y-4 rounded-2xl border border-white/15 bg-[#0A332A]/75 p-4 md:p-5">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label htmlFor="sim-feed" className="text-sm font-bold">Massa umpan</label>
              <output htmlFor="sim-feed" className="font-mono text-sm font-black tabular-nums text-y-300">{format(feed, 0)} g</output>
            </div>
            <input id="sim-feed" type="range" min="100" max="1600" step="50" value={feed} onChange={(event) => setFeed(Number(event.target.value))} className="w-full accent-[#FFD93D]" />
            <p className="mt-1 flex justify-between text-[10px] text-[#AFC8BA]"><span>100 g</span><span>1.600 g · skenario estimasi</span></p>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label htmlFor="sim-time" className="text-sm font-bold">Waktu simulasi</label>
              <output htmlFor="sim-time" className="font-mono text-sm font-black tabular-nums text-y-300">{elapsed} menit</output>
            </div>
            <input id="sim-time" type="range" min="0" max="45" step="1" value={elapsed} onChange={(event) => setElapsed(Number(event.target.value))} className="w-full accent-[#FFD93D]" />
            <div className="mt-1 flex justify-between text-[10px] text-[#AFC8BA]"><span>0 menit</span><span>45 menit · batch acuan</span></div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#5CC46A] to-[#FFD93D] transition-[width] duration-300" style={{ width: `${progress}%` }} /></div>
          </div>
          <div className={`rounded-2xl border p-3.5 ${atLimit ? "border-[#FFD93D]/60 bg-[#493D18]" : "border-white/10 bg-white/[0.04]"}`}>
            <div className="flex items-center gap-2"><GaugeIcon className={`size-4 ${atLimit ? "text-y-500" : "text-[#9CC7B6]"}`} aria-hidden />
              <label htmlFor="sim-pressure" className="text-xs font-bold">Indikator tekanan · simulasi</label>
              <output htmlFor="sim-pressure" className="ml-auto font-mono text-sm font-black tabular-nums text-y-300">{format(pressure)} bar</output>
            </div>
            <input id="sim-pressure" type="range" min="0" max="1.5" step="0.1" value={pressure} onChange={(event) => setPressure(Number(event.target.value))} className="mt-2 w-full accent-[#FFD93D]" />
            <p className={`mt-2 flex gap-1.5 text-[11px] leading-relaxed ${atLimit ? "font-bold text-y-300" : "text-[#AFC8BA]"}`} aria-live="polite">
              {atLimit && <AlertTriangleIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden />}
              {atLimit ? "Batas acuan 1,5 bar tercapai. Simulasi ini tidak mengendalikan alat nyata." : "Batas acuan operasi: ≤1,5 bar. Indikator hanya untuk pembelajaran."}
            </p>
          </div>
          <p className="rounded-xl border border-[#FFD93D]/20 bg-y-500/10 px-3 py-2.5 text-[10px] leading-relaxed text-[#DDF5D0]">Visualisasi estimasi—bukan pembacaan sensor atau instruksi pengoperasian perangkat.</p>
        </div>
      </div>
    </div>
  );
}
