import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/site/reveal";

const STEPS = [
  {
    id: 1,
    label: "Preparasi",
    body: "400 g daun pepaya dicacah dan dikeringkan; reaktor, filter, dan reservoir 8,0 L dicek.",
    metric: "400 g umpan",
  },
  {
    id: 2,
    label: "Pirolisis",
    body: "Pemanasan kompor portabel dalam kondisi minim oksigen — tekanan dijaga manometer.",
    metric: "45 mnt · ±285 °C · ≤1,5 bar",
  },
  {
    id: 3,
    label: "Filtrasi Tar",
    body: "Uap masuk dari inlet atas menembus ceramic rings — saluran tidak pernah mampat.",
    metric: "56 g tar tertahan",
  },
  {
    id: 4,
    label: "Kondensasi & Panen",
    body: "Uap bersih mengembun di koil spiral; air pendingin 12 V bersirkulasi tertutup.",
    metric: "113 mL + 82 g",
  },
];

/**
 * FR-B3 — §3 Stepper 4 tahap → deep-link ke /teknologi#tahap-N.
 */
export function FlowSection() {
  return (
    <section className="border-y border-line bg-[#F7F9F1]">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge className="rounded-full bg-g-100 px-3 py-1 text-[11px] font-bold text-g-900">
              02 · ALUR SINGKAT
            </Badge>
            <h2 className="mt-3 text-2xl font-extrabold text-ink md:text-3xl">
              Empat tahap, satu aliran
            </h2>
          </div>
          <Link
            href="/teknologi"
            className="inline-block text-sm font-semibold text-g-900 transition-transform duration-300 hover:translate-x-1 motion-reduce:transition-none"
          >
            Detail tiap unit &amp; keselamatan →
          </Link>
        </div>

        <ol className="mt-8 grid gap-5 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.id} className="h-full">
              <Reveal delayMs={i * 90}>
                <Link
                  href={`/teknologi#tahap-${s.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-all hover:-translate-y-1 hover:border-g-300 hover:shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-g-900 text-sm font-black text-y-500">
                      {s.id}
                    </span>
                    <h3 className="text-base font-bold text-ink group-hover:text-g-900">
                      {s.label}
                    </h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                  <span className="mt-4 inline-block w-fit rounded-full bg-g-100 px-2.5 py-1 text-xs font-bold text-g-900">
                    {s.metric}
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
