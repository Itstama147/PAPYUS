"use client";

import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Render `fallback` saat SSR & sebelum hydrate; ganti dengan `children`
 * sesudahnya. Dipakai untuk:
 * - konten tetap ada tanpa JS/SEO (NFR-6),
 * - kode interaktif berat dimuat sebagai chunk terpisah di luar bundle
 *   initial (NFR-2).
 */
export function ClientOnly({
  children,
  fallback = null,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  useIsoLayoutEffect(() => {
    setMounted(true);
  }, []);
  return <>{mounted ? children : fallback}</>;
}
