import Link from "next/link";
import type { CSSProperties } from "react";
import { SproutIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HeaderVisuals } from "@/components/site/header-visuals";

/**
 * Header standar halaman (FR-T1 dsb.) — gradient “Rembangan” +
 * lapisan dekoratif: dot-grid memudar, glow aurora (ambien, hormati
 * reduced-motion), cincin radar, sorotan kuning di kata terakhir,
 * dan pita aksen gradien.
 */
const FALLING_LEAVES = [
  { x: 64, delay: -3.2, duration: 11, drift: -44, turn: 220, size: 19, color: "#2F9250", opacity: 0.38 },
  { x: 70, delay: -8.6, duration: 14, drift: 54, turn: 310, size: 17, color: "#5CC46A", opacity: 0.42 },
  { x: 76, delay: -5.1, duration: 12, drift: -48, turn: 260, size: 21, color: "#A97A0B", opacity: 0.34 },
  { x: 82, delay: -10.4, duration: 15, drift: 42, turn: 340, size: 18, color: "#14583A", opacity: 0.32 },
  { x: 87, delay: -1.8, duration: 13, drift: -52, turn: 280, size: 20, color: "#2F9250", opacity: 0.4 },
  { x: 92, delay: -6.9, duration: 16, drift: 40, turn: 300, size: 16, color: "#5CC46A", opacity: 0.44 },
  { x: 97, delay: -12.7, duration: 12.5, drift: -28, turn: 240, size: 15, color: "#A97A0B", opacity: 0.32 },
] as const;

export function PageHeader({
  badge,
  title,
  lead,
}: {
  badge: string;
  title: string;
  lead: string;
}) {
  const words = title.trim().split(" ");
  const last = words.pop() ?? "";
  const head = words.join(" ");

  return (
    <section
      className="relative isolate overflow-hidden border-b border-line"
      style={{ backgroundImage: "var(--grad-rembangan)" }}
    >
      {/* ── dekorasi latar (dihiasi aria-hidden) ── */}
      <HeaderVisuals />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 select-none">
        {/* dot-grid memudar ke kiri di sisi kanan */}
        <div className="absolute inset-y-0 right-0 w-[55%] bg-[radial-gradient(rgba(20,88,58,0.16)_1.3px,transparent_1.3px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black_10%,transparent_85%)]" />
        {/* glow kuning & hijau — melayang pelan (aurora) */}
        <div className="aurora-blob absolute -top-24 right-[8%] size-64 rounded-full bg-y-300/60 blur-3xl" />
        <div className="aurora-blob delay absolute -bottom-28 left-[6%] size-56 rounded-full bg-g-500/35 blur-3xl" />
        {/* Daun pepaya jatuh perlahan — lapisan dekoratif, tidak menangkap klik */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          {FALLING_LEAVES.map((leaf, i) => (
            <svg
              key={i}
              viewBox="0 0 48 48"
              className="header-falling-leaf absolute -top-8"
              style={{
                left: `${leaf.x}%`,
                width: `${leaf.size}px`,
                height: `${leaf.size}px`,
                opacity: leaf.opacity,
                animationDelay: `${leaf.delay}s`,
                animationDuration: `${leaf.duration}s`,
                "--leaf-drift": `${leaf.drift}px`,
                "--leaf-turn": `${leaf.turn}deg`,
              } as CSSProperties}
            >
              <path
                d="M24 3c-2.7 4-3.3 7.6-2.1 10.7-4.1-3.6-8.3-4.5-11-1.8-2.2 2.3-1.8 5.7.9 9-4.3-1.1-7.6.3-8.2 3.6-.6 3.1 2.1 5.6 6.2 6.7-3.5 1.8-5.1 4.7-3.5 7.4 1.7 2.9 5.4 3.1 9.2 1.2-.9 4.2.5 7.2 3.7 7.6 3.2.4 5.4-2.4 6-6.6 2 3.7 5.2 5.3 7.8 3.5 2.7-1.9 2.4-5.5.1-9.1 4.3.9 7.4-.9 7.5-4.1.1-3.2-2.8-5.2-7-5.6 3.4-2.7 4.3-6 2-8.3-2.3-2.3-5.7-1.6-8.9 1.5 1.1-4.5-.4-8-3.5-8.4-.5-2.1-.9-4-1.2-7.3Z"
                fill={leaf.color}
              />
              <path d="M23.8 22.5c1.3 7.4 1.3 14.2.2 21" fill="none" stroke="#FFF8CC" strokeOpacity=".78" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          ))}
        </div>
        {/* cincin radar di pojok kanan-atas */}
        <svg
          className="absolute -right-10 -top-10 size-56 text-g-900/20"
          viewBox="0 0 224 224"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="112" cy="112" r="44" />
          <circle cx="112" cy="112" r="70" />
          <circle cx="112" cy="112" r="96" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
        <Badge className="w-fit gap-1.5 rounded-full border border-g-300/80 bg-white/75 px-3.5 py-1.5 text-[11px] font-bold tracking-widest text-g-900 shadow-sm backdrop-blur-sm">
          <SproutIcon className="size-3.5" aria-hidden />
          {badge}
        </Badge>

        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.06] font-extrabold tracking-tight text-ink md:text-6xl">
          {head}{" "}
          <span className="relative inline-block whitespace-nowrap">
            {last}
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-1.5 -z-10 h-3 rounded-full bg-y-300/90"
            />
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-2 md:text-lg">
          {lead}
        </p>

        {/* pita aksen gradien */}
        <div
          className="mt-7 h-1.5 w-28 rounded-full bg-gradient-to-r from-g-900 via-g-500 to-y-500"
          aria-hidden
        />
      </div>
    </section>
  );
}

/**
 * Panel kondisi-awal (belum diisi konten) — indikator fase di PRD.
 */
export function WipPanel({
  phase,
  note,
}: {
  phase: string;
  note: string;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
      <div className="rounded-2xl border border-line bg-card p-8 text-center shadow-sm md:p-12">
        <Badge className="rounded-full bg-y-500 px-3 py-1 text-[11px] font-bold text-[#3A2C02]">
          {phase}
        </Badge>
        <h2 className="mt-4 text-xl font-bold text-ink md:text-2xl">
          Halaman ini sedang disusun
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          {note}
        </p>
        <Button
          render={<Link href="/" />}
          className="mt-6 rounded-full bg-g-900 font-semibold text-white hover:bg-g-700"
        >
          Kembali ke Beranda
        </Button>
      </div>
    </div>
  );
}
