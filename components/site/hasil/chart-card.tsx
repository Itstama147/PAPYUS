import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

/**
 * Kartu chart (server component) — chrome & judul di HTML/RSC,
 * permukaan chart = children client (LazyView + Recharts dinamis).
 */
export function ChartCard({
  badge,
  title,
  desc,
  children,
}: {
  badge: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-3xl border border-line bg-card p-5 md:p-6">
      <Badge className="w-fit rounded-full bg-g-100 px-3 py-1 text-[11px] font-bold text-g-900">
        {badge}
      </Badge>
      <h3 className="mt-3 text-lg font-extrabold text-ink">{title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{desc}</p>
      <div className="mt-4 min-h-[290px]">{children}</div>
    </div>
  );
}
