import type { Metadata } from "next";
import { PageHeader } from "@/components/site/page-header";
import { ArticleGrid, EmptyArtikel } from "@/components/site/artikel/article-grid";
import { getArtikelList } from "@/lib/artikel";

/** FR-A1 hero tipografi · FR-A4 sumber MDX · FR-A6 kondisi kosong. */

export const metadata: Metadata = {
  title: "Artikel",
  description:
    "Catatan riset PAPYUS tentang batch 400 g, alur prototipe pirolisis, karakteristik kondensat, dan cara membaca hasil bioassay.",
  openGraph: {
    title: "Artikel — Wawasan & Catatan Riset PAPYUS",
    description:
      "Catatan riset, rekayasa, dan catatan lapangan dari tim PAPYUS — SMAN 28 Jakarta.",
    images: ["/opengraph-image.png"],
  },
};

export default function ArtikelPage() {
  const list = getArtikelList();
  return (
    <>
      <PageHeader
        badge="ARTIKEL"
        title="Wawasan & Catatan Riset"
        lead="Catatan riset, rekayasa, dan lapangan dari tim PAPYUS — ringkas, terukur, dan bisa ditelusuri sampai ke rujukannya."
      />
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
        {list.length === 0 ? <EmptyArtikel /> : <ArticleGrid items={list} />}
      </div>
    </>
  );
}
