"use client";

import dynamic from "next/dynamic";
import { LazyView } from "@/components/site/lazy-view";

/**
 * FR-H1/H2 — permukaan chart: Recharts dimuat dinamis + mount saat terlihat
 * (animasi mulai saat masuk viewport). Fallback HTML = data tetap terbaca
 * tanpa JS (NFR-6) sambil menjaga tinggi area.
 */
const MassDonut = dynamic(() => import("./charts").then((m) => ({ default: m.MassDonut })));
const MortalityBar = dynamic(() => import("./charts").then((m) => ({ default: m.MortalityBar })));

const MASS_FALLBACK = [
  ["Kondensat", "113 mL", "28,25%", "#5CC46A"],
  ["Residu padat", "82 g", "20,5%", "#14583A"],
  ["Tar tertahan", "56 g", "14%", "#A97A0B"],
  ["Gas & susut", "149 g", "37,25%", "#FFD93D"],
] as const;

const MORT_FALLBACK = [
  ["Kontrol", "4%", "7%"],
  ["10%", "18%", "29%"],
  ["20%", "37%", "51%"],
  ["30%", "56%", "72%"],
] as const;

function DonutFallback() {
  return (
    <table className="w-full text-sm">
      <tbody>
        {MASS_FALLBACK.map(([n, v, p, c]) => (
          <tr key={n} className="border-b border-line last:border-0">
            <td className="py-2">
              <span className="mr-2 inline-block size-2.5 rounded-sm align-middle" style={{ background: c }} />
              {n}
            </td>
            <td className="py-2 text-right font-bold tabular-nums text-g-900">{v}</td>
            <td className="py-2 text-right text-muted-foreground tabular-nums">{p}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function BarFallback() {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-xs text-muted-foreground">
          <th className="py-1 font-medium">Perlakuan</th>
          <th className="py-1 text-right font-medium">24 jam</th>
          <th className="py-1 text-right font-medium">48 jam</th>
        </tr>
      </thead>
      <tbody>
        {MORT_FALLBACK.map(([n, a, b]) => (
          <tr key={n} className="border-b border-line last:border-0">
            <td className="py-2">{n}</td>
            <td className="py-2 text-right tabular-nums">{a}</td>
            <td className="py-2 text-right font-bold tabular-nums text-g-900">{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function DonutSurface() {
  return (
    <LazyView className="min-h-[290px]">
      <MassDonut />
    </LazyView>
  );
}

export function MortalitySurface() {
  return (
    <LazyView className="min-h-[290px]">
      <MortalityBar />
    </LazyView>
  );
}
