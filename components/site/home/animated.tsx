"use client";

import dynamic from "next/dynamic";

/**
 * NFR-2 — Animasi ReactBits dimuat setelah hydrate, sehingga chunk-nya TIDAK
 * ikut bundle initial (bukan <script> di HTML). SSR/no-JS menampilkan fallback
 * berisi konten asli (NFR-6: tanpa konten yang hanya muncul lewat animasi).
 */
export { ClientOnly } from "@/components/site/client-only";

export const SplitText = dynamic(() => import("@/components/SplitText"));
export const GradientWaves = dynamic(() => import("@/components/GradientWaves"));
export const CountUp = dynamic(() => import("@/components/CountUp"));
