"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mount saat pertama masuk viewport (IntersectionObserver, sekali jalan).
 * Dipakai untuk chart Recharts: aman bundle (lazy) + animasi mulai saat terlihat.
 * Fallback = konten HTML yang tetap terbaca untuk no-JS/SEO (NFR-6).
 */
export function LazyView({
  children,
  fallback = null,
  className = "",
  style,
  threshold = 0.15,
}: {
  children: ReactNode;
  fallback?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={className} style={style}>
      {on ? children : fallback}
    </div>
  );
}
