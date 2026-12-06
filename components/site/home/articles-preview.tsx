import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatTanggal, getArtikelList } from "@/lib/artikel";

/**
 * Cuplikan artikel terbaru memakai sumber MDX yang sama dengan halaman /artikel.
 * Dengan demikian judul, tanggal, kategori, gambar, dan tautan selalu sinkron.
 */
export function ArticlesPreview() {
  const articles = getArtikelList().slice(0, 3);

  return (
    <section className="border-t border-line bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge className="rounded-full bg-g-100 px-3 py-1 text-[11px] font-bold text-g-900">
              04 · DARI MEJA KAMI
            </Badge>
            <h2 className="mt-3 text-2xl font-extrabold text-ink md:text-3xl">
              Artikel &amp; catatan riset
            </h2>
          </div>
          <Link
            href="/artikel"
            className="rounded-full border border-g-900/20 bg-white px-4 py-2 text-sm font-semibold text-g-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-g-100 hover:shadow-md motion-reduce:transition-none"
          >
            Semua artikel →
          </Link>
        </div>

        {articles.length > 0 ? (
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link href={`/artikel/${article.slug}`} className="group block h-full">
                  <Card className="h-full overflow-hidden border-line bg-card p-0 transition-all group-hover:-translate-y-1 group-hover:border-g-300 group-hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-g-700">
                    <div className="relative h-36 w-full overflow-hidden bg-g-100">
                      <Image
                        src={article.cover}
                        alt={article.title}
                        fill
                        sizes="(max-width: 767px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-[#151A17]/85 px-2.5 py-1 text-[10px] font-bold tracking-wide text-y-500 backdrop-blur-sm">
                        {article.category}
                      </span>
                    </div>
                    <div className="flex h-[190px] flex-col gap-2 p-5">
                      <p className="text-[11px] font-medium text-muted-foreground">
                        {formatTanggal(article.date)} · {article.readTime}
                      </p>
                      <h3 className="line-clamp-2 text-base leading-snug font-bold text-ink transition-colors group-hover:text-g-900">
                        {article.title}
                      </h3>
                      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {article.excerpt}
                      </p>
                    </div>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 rounded-2xl border border-dashed border-line bg-card p-6 text-sm text-muted-foreground">
            Artikel terbaru sedang disiapkan. Buka halaman artikel untuk melihat koleksi PAPYUS.
          </p>
        )}
      </div>
    </section>
  );
}
