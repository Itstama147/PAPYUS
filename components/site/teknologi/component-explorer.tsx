"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { UNITS } from "./units-data";

/**
 * FR-T3 (revisi atas permintaan pengguna) — foto prototipe asli + penanda
 * komponen: klik penanda → panel detail beranimasi masuk.
 * Posisi hotspot dalam % terhadap foto penuh (1200×900).
 */
const HOTSPOT: Record<string, { x: number; y: number; num: number }> = {
  reaktor: { x: 34, y: 24, num: 1 }, // panci tekanan di atas kompor
  filter: { x: 67, y: 36, num: 2 }, // tabung filter tar (kanan atas)
  kondensor: { x: 68, y: 70, num: 3 }, // ember koil spiral (kanan bawah)
  kolektor: { x: 61, y: 81, num: 4 }, // jalur keluar gravitasi
};

export function ComponentExplorer() {
  const [aktif, setAktif] = useState<string>("reaktor");
  const unit = UNITS.find((u) => u.value === aktif) ?? UNITS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
      {/* ── Foto prototipe + penanda ── */}
      <div>
        <div
          role="group"
          aria-label="Penanda komponen prototipe — pilih untuk melihat detail"
          className="relative overflow-hidden rounded-3xl border border-line bg-black"
        >
          <Image
            src="/images/prototipe-eksplor.webp?v=3"
            alt="Prototipe PAPYUS: panci tekanan di atas kompor portabel (kiri) terhubung ke tabung filter tar dan kondensor spiral (kanan)"
            width={1200}
            height={900}
            priority
            sizes="(max-width: 1023px) 100vw, 58vw"
            className="h-auto w-full"
          />
          {UNITS.map((u) => {
            const h = HOTSPOT[u.value];
            const on = u.value === aktif;
            return (
              <button
                key={u.value}
                type="button"
                onClick={() => setAktif(u.value)}
                aria-pressed={on}
                aria-label={`Lihat detail komponen ${u.label}`}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 outline-none"
              >
                <span
                  className={cn(
                    "relative flex size-8 items-center justify-center rounded-full border-2 text-xs font-black transition-all duration-300 ease-out",
                    "focus-visible:ring-4 focus-visible:ring-y-500/60 motion-reduce:transition-none",
                    on
                      ? "scale-110 border-white bg-y-500 text-[#3A2C02] shadow-lg shadow-black/40"
                      : "border-white/80 bg-white/95 text-g-900 hover:scale-110 hover:bg-y-100",
                  )}
                >
                  {h.num}
                  {/* pulsa lembut saat aktif (mati di reduced-motion) */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-0 rounded-full bg-y-500/50 motion-reduce:animate-none",
                      on ? "animate-ping" : "opacity-0",
                    )}
                  />
                </span>
                {/* label muncul saat hover/fokus/aktif — memudar saat kursor pergi */}
                <span
                  className={cn(
                    "pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold shadow-sm transition-opacity duration-200 motion-reduce:transition-none",
                    on
                      ? "bg-y-500 text-[#3A2C02] opacity-100"
                      : "bg-white/95 text-g-900 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
                  )}
                >
                  {u.label}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 px-1 text-xs text-muted-foreground">
          Klik penanda pada foto untuk penjelasan tiap komponen.
        </p>
      </div>

      {/* ── Panel detail (animasi masuk saat ganti) ── */}
      <div aria-live="polite">
        <div
          key={aktif}
          data-unit-panel
          className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-right-3 motion-safe:duration-250"
        >
          <div className="rounded-3xl border border-line bg-card p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-g-900 text-xs font-black text-y-500">
                {HOTSPOT[unit.value].num}
              </span>
              <h3 className="text-lg font-extrabold text-ink">{unit.title}</h3>
              <Badge className="rounded-full bg-y-500 px-2 py-0.5 text-[10px] font-black text-[#3A2C02] hover:bg-y-500">
                TRL 4
              </Badge>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{unit.desc}</p>
            <div
              role="region"
              aria-label={`Spesifikasi ${unit.title} — gulir mendatar bila perlu`}
              tabIndex={0}
              className="mt-4 overflow-x-auto rounded-lg focus-visible:ring-2 focus-visible:ring-g-700/40"
            >
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line">
                    <th className="py-2 pr-4 text-left text-xs font-bold tracking-wide text-g-900 uppercase">
                      Parameter
                    </th>
                    <th className="py-2 text-left text-xs font-bold tracking-wide text-g-900 uppercase">
                      Spesifikasi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {unit.spec.map(([k, v]) => (
                    <tr key={k} className="border-b border-line last:border-0">
                      <td className="py-2.5 pr-4 align-top text-muted-foreground">{k}</td>
                      <td className="py-2.5 font-semibold text-ink">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
