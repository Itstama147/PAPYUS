import { SproutIcon, TimerIcon, WheatIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/site/reveal";
import { AnimatedNumber } from "@/components/site/animated-number";

const CARDS = [
  {
    icon: WheatIcon,
    from: 60,
    to: 70,
    suffix: "%",
    title: "Biaya ternak dari pakan",
    body: "Hingga 60–70% biaya usaha ternak terserap oleh pakan — dan 70–90% ransum ruminansia berupa Hijauan Pakan Ternak (HPT).",
    source: "Saking & Qomariyah, 2017",
  },
  {
    icon: SproutIcon,
    from: 0,
    to: 3,
    prefix: "1,5–",
    suffix: " ton",
    title: "Limbah daun pepaya / ha / tahun",
    body: "Pangkasan daun pepaya di kebun-kandang terbuang sia-sia — padahal berpotensi diolah menjadi bio-input peternakan.",
    source: "BPS, 2023",
  },
  {
    icon: TimerIcon,
    from: 0,
    to: 45,
    suffix: " menit",
    title: "Proses terintegrasi PAPYUS",
    body: "Satu putaran 45 menit menggantikan jalur dekantasi ±3 bulan pada tungku drum konvensional.",
    source: "Ouattara dkk., 2023",
  },
];

/**
 * FR-B2 — §2 Masalah: 3 kartu KPI + CountUp (sekali saat masuk viewport).
 */
export function ProblemSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge className="rounded-full bg-g-100 px-3 py-1 text-[11px] font-bold text-g-900">
            01 · LATAR BELAKANG
          </Badge>
          <h2 className="mt-3 max-w-xl text-2xl font-extrabold text-ink md:text-3xl">
            Pakan mahal, hijauan rawan hama, limbah terbuang
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Tiga titik nyeri sektor peternakan yang menjadi alasan lahirnya PAPYUS —
          semua angka bersumber dari kajian pustaka.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {CARDS.map((c, i) => (
          <Reveal key={c.title} delayMs={i * 90}>
            <Card className="h-full rounded-2xl border-line bg-card p-6 transition-all hover:-translate-y-1 hover:border-g-300 hover:shadow-lg">
              <div className="flex size-11 items-center justify-center rounded-xl bg-g-100 text-g-900">
                <c.icon className="size-5" aria-hidden />
              </div>
              <div className="mt-4 text-4xl font-black text-g-900 tabular-nums">
                <AnimatedNumber
                  from={c.from}
                  to={c.to}
                  prefix={c.prefix ?? ""}
                  suffix={c.suffix}
                />
              </div>
              <h3 className="mt-2 text-base font-bold text-ink">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              <p className="mt-3 text-[11px] text-g-900/80 italic">{c.source}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
