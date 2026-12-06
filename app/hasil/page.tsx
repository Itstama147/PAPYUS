import type { Metadata } from "next";
import { ArrowRightIcon, MicroscopeIcon, RocketIcon, SproutIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { ChartsBlock } from "@/components/site/hasil/charts-block";
import { CharacteristicsTable, ComparisonTable } from "@/components/site/hasil/result-tables";
import { CalculatorsBlock } from "@/components/site/hasil/calculators-block";

export const metadata: Metadata = {
  title: "Hasil Uji",
  description:
    "Neraca massa batch 400 g, bioassay Oxya hyla (72% mortalitas 48 jam), karakteristik kondensat, dan roadmap pengembangan PAPYUS.",
};

const CALLOUTS = [
  {
    value: "n = 400",
    label: "ekor Oxya hyla diuji",
    note: "4 perlakuan × 100 ekor — desain bioassay terkontrol.",
    dark: false,
  },
  {
    value: "+21–22",
    label: "poin mortalitas / +10% konsentrasi",
    note: "Dosis–respons hampir linier dari kontrol hingga 30%.",
    dark: false,
  },
  {
    value: "69,9%",
    label: "terkoreksi Abbott (30%, 48 jam)",
    note: "Angka signature PAPYUS — indikasi awal, bukan klaim akhir.",
    dark: true,
  },
] as const;

const ROADMAP = [
  {
    n: "Tahap 1 · Saat ini",
    body: "Prototipe 3 L + bioassay · TRL 4",
    icon: SproutIcon,
    active: true,
  },
  {
    n: "Tahap 2 · Validasi",
    body: "GC-MS, dosis aman HPT, uji NH₃ kandang",
    icon: MicroscopeIcon,
    active: false,
  },
  {
    n: "Tahap 3 · Skala KTT",
    body: "Scale-up reaktor 20 L otomatis",
    icon: RocketIcon,
    active: false,
  },
] as const;

/**
 * FR-H1–FR-H8 — Halaman Hasil Uji (M2).
 */
export default function HasilPage() {
  return (
    <>
      <PageHeader
        badge="BAGIAN 06 · KEUNGGULAN & POTENSI PENERAPAN"
        title="Hasil Uji & Data"
        lead="Seluruh angka berasal dari data kanonik batch 400 g — neraca massa, uji mortalitas hama, karakteristik produk, dan peta pengembangan."
      />

      {/* FR-H1 + FR-H2 — chart (lazy Recharts) */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16">
        <ChartsBlock />
      </section>

      {/* Kalkulator interaktif — dipisah dari grafik, tetap di halaman Hasil */}
      <section id="kalkulator" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-14 md:px-6 md:pb-16">
        <CalculatorsBlock />
      </section>

      {/* FR-H3 — kartu ringkas */}
      <section className="mx-auto max-w-7xl px-4 pb-14 md:px-6 md:pb-16">
        <div className="grid gap-5 md:grid-cols-3">
          {CALLOUTS.map((c, i) => (
            <Reveal key={c.value} delayMs={i * 90}>
              <Card
                className={
                  "h-full rounded-2xl p-5 transition-transform hover:-translate-y-0.5 " +
                  (c.dark
                    ? "border-0 bg-g-900 shadow-[0_14px_34px_rgba(20,88,58,0.25)]"
                    : "border-line bg-card")
                }
              >
                <p
                  className={
                    "text-3xl font-black tabular-nums " +
                    (c.dark ? "text-y-500" : "text-g-900")
                  }
                >
                  {c.value}
                </p>
                <p className={"mt-1 text-sm font-bold " + (c.dark ? "text-white" : "text-ink")}>
                  {c.label}
                </p>
                <p
                  className={
                    "mt-2 text-xs leading-relaxed " +
                    (c.dark ? "text-[#DDF5D0]" : "text-muted-foreground")
                  }
                >
                  {c.note}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FR-H4 + FR-H5 — tabel */}
      <section className="border-y border-line bg-[#F7F9F1]">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-14 md:grid-cols-2 md:px-6 md:py-16">
          <Reveal className="min-w-0">
            <div className="h-full rounded-3xl border border-line bg-card p-5 md:p-6">
              <Badge className="rounded-full bg-g-100 px-3 py-1 text-[11px] font-bold text-g-900">
                FR-H4 · PRODUK
              </Badge>
              <h2 className="mt-3 text-xl font-extrabold text-ink">
                Karakteristik kondensat
              </h2>
              <div className="mt-4">
                <CharacteristicsTable />
              </div>
            </div>
          </Reveal>
          <Reveal delayMs={90} className="min-w-0">
            <div className="h-full rounded-3xl border border-line bg-card p-5 md:p-6">
              <Badge className="rounded-full bg-y-500 px-3 py-1 text-[11px] font-bold text-[#3A2C02]">
                FR-H5 · PERBANDINGAN
              </Badge>
              <h2 className="mt-3 text-xl font-extrabold text-ink">
                PAPYUS vs metode lama
              </h2>
              <div className="mt-4">
                <ComparisonTable />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FR-H6 — roadmap + FR-H7 disclaimer */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Badge className="rounded-full bg-g-100 px-3 py-1 text-[11px] font-bold text-g-900">
              ROADMAP PENGEMBANGAN
            </Badge>
            <h2 className="mt-3 text-2xl font-extrabold text-ink md:text-3xl">
              Tiga tahap menuju penerapan
            </h2>
          </div>
        </div>
        <ol className="mt-6 grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
          {ROADMAP.map((r, i) => (
            <li key={r.n} className="contents">
              <Reveal delayMs={i * 90}>
                <div
                  className={
                    "flex h-full flex-col rounded-2xl border p-5 " +
                    (r.active
                      ? "border-g-900 bg-g-900 text-white shadow-[0_14px_30px_rgba(20,88,58,0.22)]"
                      : "border-line bg-card")
                  }
                >
                  <span
                    className={
                      "flex size-9 items-center justify-center rounded-xl " +
                      (r.active ? "bg-y-500 text-[#3A2C02]" : "bg-g-100 text-g-900")
                    }
                  >
                    <r.icon className="size-4.5" aria-hidden />
                  </span>
                  <p
                    className={
                      "mt-3 text-sm font-black " + (r.active ? "text-y-500" : "text-g-900")
                    }
                  >
                    {r.n}
                  </p>
                  <p
                    className={
                      "mt-1 text-sm leading-relaxed " +
                      (r.active ? "text-[#DDF5D0]" : "text-muted-foreground")
                    }
                  >
                    {r.body}
                  </p>
                </div>
              </Reveal>
              {i < ROADMAP.length - 1 && (
                <span
                  className="hidden items-center justify-center text-g-500 md:flex"
                  aria-hidden
                >
                  <ArrowRightIcon className="size-5" />
                </span>
              )}
            </li>
          ))}
        </ol>

        {/* FR-H7 — disclaimer saintifik */}
        <p className="mt-6 flex max-w-3xl gap-2 rounded-xl border border-line bg-cream/60 px-4 py-3 text-xs leading-relaxed text-ink-2 md:text-sm">
          <span aria-hidden className="text-base leading-none">⚠️</span>
          <span>
            <b className="text-g-900">Catatan jujur:</b> angka mortalitas menunjukkan indikasi
            awal. Kalibrasi dosis aman non-fitotoksik untuk HPT, uji GC-MS, dan uji lapangan
            dijadwalkan pada Tahap 2 — belum untuk klaim produk jadi.
          </span>
        </p>
      </section>

      {/* FR-H8 — CTA dialog unduh */}
    </>
  );
}
