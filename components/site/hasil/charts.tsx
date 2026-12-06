"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

/**
 * FR-H1 & FR-H2 — chart Recharts (hanya dipanggil dari charts-section yang
 * lazy). File ini TIDAK pernah di-SSR (digate LazyView) sehingga bundle
 * Recharts tidak masuk initial load (NFR-2).
 */

function useReducedMotion() {
  const [reduce] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true,
  );
  return reduce;
}

export const MASS_DATA = [
  { name: "Kondensat", value: 113, unit: "mL", pct: "28,25%", color: "#5CC46A" },
  { name: "Residu padat", value: 82, unit: "g", pct: "20,5%", color: "#14583A" },
  { name: "Tar tertahan", value: 56, unit: "g", pct: "14%", color: "#A97A0B" },
  { name: "Gas & susut", value: 149, unit: "g", pct: "37,25%", color: "#FFD93D" },
];

const MORT_DATA = [
  { name: "Kontrol", j24: 4, j48: 7 },
  { name: "10%", j24: 18, j48: 29 },
  { name: "20%", j24: 37, j48: 51 },
  { name: "30%", j24: 56, j48: 72 },
];

export function MassDonut() {
  const reduce = useReducedMotion();
  return (
    <div role="img" aria-label="Donut neraca massa batch 400 g: kondensat 113 mL 28,25 persen, residu padat 82 g 20,5 persen, tar tertahan 56 g 14 persen, gas dan susut 149 g 37,25 persen">
      <div className="relative">
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={MASS_DATA}
              dataKey="value"
              nameKey="name"
              innerRadius={62}
              outerRadius={96}
              paddingAngle={2}
              stroke="#FAFAF4"
              strokeWidth={2}
              isAnimationActive={!reduce}
              animationDuration={900}
            >
              {MASS_DATA.map((e) => (
                <Cell key={e.name} fill={e.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => {
                const row = MASS_DATA.find((m) => m.name === name);
                return [`${value} ${row?.unit ?? ""} · ${row?.pct ?? ""}`, String(name)];
              }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #E4E5DE",
                background: "#FAFAF4",
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-g-900 tabular-nums">400 g</span>
          <span className="text-[11px] text-muted-foreground">total per batch</span>
        </div>
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
        {MASS_DATA.map((e) => (
          <li key={e.name} className="flex items-center gap-2 text-xs text-ink-2">
            <span className="size-2.5 shrink-0 rounded-sm" style={{ background: e.color }} aria-hidden />
            <span className="truncate">
              {e.name} — <b className="tabular-nums">{e.value} {e.unit}</b> ({e.pct})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MortalityBar() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState({ h24: true, h48: true });
  const toggle = (key: "h24" | "h48") => setVisible((current) => {
    const other = key === "h24" ? "h48" : "h24";
    if (current[key] && !current[other]) return current;
    return { ...current, [key]: !current[key] };
  });
  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-2" role="group" aria-label="Pilih seri mortalitas yang ditampilkan">
        <button type="button" aria-pressed={visible.h24} onClick={() => toggle("h24")} className={`min-h-9 rounded-full border px-3 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-g-700 ${visible.h24 ? "border-g-300 bg-g-100 text-g-900" : "border-line bg-white text-muted-foreground"}`}>
          ● 24 jam
        </button>
        <button type="button" aria-pressed={visible.h48} onClick={() => toggle("h48")} className={`min-h-9 rounded-full border px-3 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-g-700 ${visible.h48 ? "border-g-900 bg-g-900 text-white" : "border-line bg-white text-muted-foreground"}`}>
          ● 48 jam
        </button>
      </div>
      <div role="img" aria-label={`Grafik mortalitas Oxya hyla. Seri 24 jam ${visible.h24 ? "ditampilkan" : "disembunyikan"}; seri 48 jam ${visible.h48 ? "ditampilkan" : "disembunyikan"}. Data: kontrol 4/7%, 10% 18/29%, 20% 37/51%, 30% 56/72%.`}>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={MORT_DATA} margin={{ top: 8, right: 4, bottom: 0, left: -18 }} barGap={3} barCategoryGap="26%">
          <CartesianGrid strokeDasharray="3 3" stroke="#E4E5DE" vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={{ stroke: "#E4E5DE" }}
            fontSize={12}
            fill="#353B36"
          />
          <YAxis
            domain={[0, 80]}
            unit="%"
            tickLine={false}
            axisLine={false}
            fontSize={11}
            fill="#8C9288"
          />
          <Tooltip
            cursor={{ fill: "rgba(20,88,58,0.06)" }}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #E4E5DE",
              background: "#FAFAF4",
              fontSize: 12,
            }}
            formatter={(value) => [`${value}%`]}
            labelFormatter={(label) =>
              label === "Kontrol" ? "Kelompok kontrol" : `Konsentrasi ${label}`
            }
          />
          {visible.h24 && <Bar
            dataKey="j24"
            name="24 jam"
            fill="#A6E38E"
            radius={[6, 6, 0, 0]}
            maxBarSize={30}
            isAnimationActive={!reduce}
            animationDuration={800}
          />}
          {visible.h48 && <Bar
            dataKey="j48"
            name="48 jam"
            fill="#14583A"
            radius={[6, 6, 0, 0]}
            maxBarSize={30}
            isAnimationActive={!reduce}
            animationDuration={800}
          />}
        </BarChart>
      </ResponsiveContainer>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-2">
        {visible.h24 && <li className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-g-300" aria-hidden />24 jam</li>}
        {visible.h48 && <li className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-g-900" aria-hidden />48 jam</li>}
        <li className="text-muted-foreground">Oxya hyla · n = 400 (4 × 100)</li>
      </ul>
      </div>
    </div>
  );
}
