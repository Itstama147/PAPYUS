"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { ClientOnly } from "@/components/site/client-only";

/**
 * NFR-2 — Widget interaktif /teknologi: Tabs & Accordion di-import dinamis
 * sehingga chunk-nya di luar bundle initial. SSR/no-JS memakai
 * `fallback` (HTML murni dari static-fallbacks.tsx).
 */
const ComponentExplorer = dynamic(
  () =>
    import("@/components/site/teknologi/component-explorer").then((m) => ({
      default: m.ComponentExplorer,
    })),
);
const StepsAccordion = dynamic(
  () =>
    import("@/components/site/teknologi/steps-accordion").then((m) => ({
      default: m.StepsAccordion,
    })),
);
const ProcessSimulator = dynamic(
  () =>
    import("@/components/site/teknologi/process-simulator").then((m) => ({
      default: m.ProcessSimulator,
    })),
);

export function UnitExplorerWidget({ fallback }: { fallback: ReactNode }) {
  return <ClientOnly fallback={fallback}><ComponentExplorer /></ClientOnly>;
}

export function StepsWidget({ fallback }: { fallback: ReactNode }) {
  return <ClientOnly fallback={fallback}><StepsAccordion /></ClientOnly>;
}

export function ProcessSimulatorWidget({ fallback }: { fallback: ReactNode }) {
  return <ClientOnly fallback={fallback}><ProcessSimulator /></ClientOnly>;
}
