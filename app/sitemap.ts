import type { MetadataRoute } from "next";
import { getArtikelList } from "@/lib/artikel";

export const dynamic = "force-static";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const halaman: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date("2026-10-22"), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/teknologi`, lastModified: new Date("2026-10-22"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/hasil`, lastModified: new Date("2026-10-22"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/artikel`, lastModified: new Date("2026-10-22"), changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/tentang`, lastModified: new Date("2026-10-22"), changeFrequency: "monthly", priority: 0.6 },
  ];
  const artikel: MetadataRoute.Sitemap = getArtikelList().map((a) => ({
    url: `${BASE}/artikel/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...halaman, ...artikel];
}
