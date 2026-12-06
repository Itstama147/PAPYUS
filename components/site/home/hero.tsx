import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { HeroTitle } from "@/components/site/home/hero-title";
import { HeroWaves } from "@/components/site/home/hero-waves";
import { HeaderVisuals } from "@/components/site/header-visuals";

const STATS = [
  "400 g → 113 mL kondensat",
  "82 g residu padat",
  "45 menit",
  "72% / 48 jam",
];

/**
 * FR-B1 — Hero animasi: gradient “Pagi” + GradientWaves (ReactBits) + SplitText.
 * Hero kini server component; bagian animasi = leaf client (NFR-2).
 */
export function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[680px] flex-col overflow-hidden md:min-h-[85svh]"
      style={{ backgroundImage: "var(--grad-pagi)" }}
    >
      <HeaderVisuals />

      {/* Gelombang ladang di pita bawah — fade ke atas agar teks aman kontrasnya */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[45%]"
        style={{
          WebkitMaskImage: "linear-gradient(to top, black 25%, transparent 92%)",
          maskImage: "linear-gradient(to top, black 25%, transparent 92%)",
        }}
      >
        <HeroWaves />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 content-center px-4 pt-14 pb-32 md:px-6 md:pt-20 md:pb-36 md:grid-cols-[1.08fr_0.92fr] md:grid-rows-[auto_auto_auto_auto_auto] md:items-start md:gap-x-5">
        <Badge className="w-fit rounded-full bg-[#151A17] px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-y-500 hover:bg-[#151A17] md:col-span-2 md:row-start-1">
          FGD &amp; RESEARCH EXPOSURE · SUGT ITB 2026
        </Badge>

        <HeroTitle />

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-2 md:text-lg md:col-start-1 md:row-start-3">
          PAPYUS adalah prototipe pirolisis 4 tahap berskala laboratorium: reaktor 3 L,
          filtrasi tar vertikal, kondensor spiral sirkulasi tertutup — mengubah biomassa
          menjadi dua produk bernilai untuk peternakan rakyat.
        </p>

        {/* Strip data kanonik (PRD §5.3) */}
        <ul className="mt-5 flex flex-wrap gap-2 text-xs font-bold md:text-sm md:col-start-1 md:row-start-4">
          {STATS.map((s) => (
            <li
              key={s}
              className="rounded-full border border-g-900/15 bg-white/70 px-3 py-1.5 text-g-900 backdrop-blur-sm"
            >
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3 md:col-start-1 md:row-start-5">
          <Link
            href="/teknologi"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full bg-g-900 px-6 font-semibold text-white hover:bg-g-700",
            )}
          >
            Lihat Cara Kerja
          </Link>
          <Link
            href="/hasil"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full bg-y-500 px-6 font-bold text-[#151A17] hover:bg-y-700 hover:text-[#151A17]",
            )}
          >
            Hasil Uji 72% →
          </Link>
        </div>

        <figure className="relative mx-auto mt-5 w-full max-w-[540px] md:col-start-2 md:row-span-4 md:row-start-2 md:mt-6 md:max-w-none md:self-start">
          <div aria-hidden className="absolute inset-[12%] rounded-[42%] bg-gradient-to-br from-[#A6E38E]/55 via-[#FFD93D]/25 to-[#5CC46A]/40 blur-3xl" />
          <Image
            src="/images/papyus-distillation-system.png?v=3"
            alt="Foto alat transparan prototipe PAPYUS: reaktor, filter tar vertikal, kondensor spiral, dan kolektor"
            width={1448}
            height={1086}
            priority
            sizes="(min-width: 768px) 46vw, 100vw"
            className="relative z-10 mx-auto h-auto max-h-[250px] w-full object-contain drop-shadow-[0_24px_34px_rgba(20,88,58,0.18)] sm:max-h-[300px] md:max-h-[380px] lg:max-h-[460px]"
          />
          <figcaption className="relative z-10 mx-auto -mt-1 w-fit rounded-full border border-white/80 bg-white/75 px-4 py-2 text-[11px] font-bold text-g-900 shadow-sm backdrop-blur-sm">
            Sistem alat PAPYUS · skala laboratorium
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
