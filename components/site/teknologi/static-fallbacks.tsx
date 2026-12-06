import { UNITS } from "@/components/site/teknologi/units-data";
import { STEPS } from "@/components/site/teknologi/steps-data";

/**
 * Fallback SSR/no-JS untuk bagian interaktif (NFR-2 & NFR-6):
 * seluruh konten spesifikasi & tahap tetap terbaca sebagai HTML murni —
 * Tabs/Accordion menyusul sebagai penyempurnaan setelah hydrate.
 */

export function StaticUnitSpecs() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {UNITS.map((u) => (
        <div key={u.value} className="rounded-2xl border border-line bg-card p-5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-extrabold text-ink">
              <span className="mr-2 inline-flex size-6 items-center justify-center rounded-full bg-g-900 text-[11px] font-black text-y-500">
                {UNITS.indexOf(u) + 1}
              </span>
              {u.title}
            </h3>
            <span className="rounded-full bg-y-500 px-2 py-0.5 text-[10px] font-black text-[#3A2C02]">
              TRL 4
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.desc}</p>
          <dl className="mt-3 grid grid-cols-[38%_1fr] gap-x-3 gap-y-1.5 text-xs">
            {u.spec.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

export function StaticStepsList() {
  return (
    <ol className="rounded-2xl border border-line bg-card px-5">
      {STEPS.map((s) => (
        <li key={s.id} id={s.id} className="scroll-mt-24 border-b border-line py-4 last:border-0">
          <p className="text-[15px] font-bold text-ink">{s.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
