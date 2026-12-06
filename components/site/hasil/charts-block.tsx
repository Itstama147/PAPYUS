import { Badge } from "@/components/ui/badge";
import { ChartCard } from "@/components/site/hasil/chart-card";
import { DonutSurface, MortalitySurface } from "@/components/site/hasil/charts-section";

/**
 * FR-H1/H2 — blok chart lengkap (server): kartu + permukaan chart lazy
 * + anotasi Abbott.
 */
export function ChartsBlock() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <ChartCard
        badge="FR-H1 · NERACA MASSA"
        title="400 g masuk → 4 fraksi keluar"
        desc="Kondensat + residu + tar + gas/susut; animasi saat pertama terlihat."
      >
        <DonutSurface />
      </ChartCard>

      <ChartCard
        badge="FR-H2 · BIOASSAY"
        title="Mortalitas Oxya hyla — 24 & 48 jam"
        desc="Empat perlakuan (kontrol 5%–30%): dosis–respons naik tajam."
      >
        <MortalitySurface />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge className="rounded-full bg-y-500 px-2.5 py-1 text-[11px] font-black text-[#3A2C02] hover:bg-y-500">
            69,9% terkoreksi Abbott
          </Badge>
          <span className="text-[11px] text-muted-foreground">pada 30%, 48 jam</span>
        </div>
      </ChartCard>
    </div>
  );
}
