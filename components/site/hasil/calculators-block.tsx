"use client";

import dynamic from "next/dynamic";
import { ClientOnly } from "@/components/site/client-only";
import { LazyView } from "@/components/site/lazy-view";

const InteractiveCalculators = dynamic(() =>
  import("@/components/site/hasil/interactive-calculators").then((m) => ({ default: m.InteractiveCalculators })),
);

function CalculatorFallback() {
  return (
    <div className="rounded-3xl border border-line bg-card p-5">
      <h3 className="text-lg font-extrabold text-ink">Kalkulator batch referensi</h3>
      <p className="mt-2 text-sm text-muted-foreground">400 g umpan · hasil: 113 mL kondensat, 82 g residu padat, 56 g tar tertahan, dan 149 g gas/susut.</p>
      <p className="mt-2 text-xs text-muted-foreground">Aktifkan JavaScript untuk menggunakan kalkulator skenario interaktif.</p>
    </div>
  );
}

export function CalculatorsBlock() {
  return (
    <LazyView className="min-h-[450px]" fallback={<CalculatorFallback />}>
      <ClientOnly fallback={<CalculatorFallback />}>
        <InteractiveCalculators />
      </ClientOnly>
    </LazyView>
  );
}
