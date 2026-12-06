import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Badge } from "@/components/ui/badge";
import { mdxComponents } from "@/components/site/artikel/mdx-components";
import { ShareButtons } from "@/components/site/artikel/share-buttons";
import { HeaderVisuals } from "@/components/site/header-visuals";
import { formatTanggal, getArtikelBySlug, getArtikelList } from "@/lib/artikel";

/** FR-A5 halaman detail · FR-A7 SEO dari frontmatter. */

export function generateStaticParams() {
  return getArtikelList().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArtikelBySlug(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: {
      type: "article",
      title: a.title,
      description: a.excerpt,
      publishedTime: a.date,
      authors: ["PAPYUS Team"],
      url: `/artikel/${slug}`,
      images: ["/opengraph-image.png"],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.excerpt },
  };
}

function ArtikelDetailFallback() {
  return (
    <article aria-busy="true">
      <p className="sr-only" role="status">Memuat artikel…</p>
      <header className="border-b border-line bg-[#F7F9F1]">
        <div className="mx-auto max-w-4xl px-4 pt-10 pb-12 md:px-6 md:pt-14">
          <div className="motion-safe:animate-pulse">
            <div className="h-4 w-36 rounded bg-g-100" />
            <div className="mt-8 h-4 w-28 rounded-full bg-g-100" />
            <div className="mt-5 h-10 max-w-2xl rounded bg-g-100" />
            <div className="mt-3 h-4 w-48 rounded bg-g-100" />
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-4 pt-8 md:px-6">
        <div className="aspect-16/9 rounded-3xl border border-line bg-g-100" />
      </div>
      <div className="mx-auto max-w-[720px] space-y-4 px-4 py-10 md:px-6">
        <div className="h-4 w-full rounded bg-g-100" />
        <div className="h-4 w-11/12 rounded bg-g-100" />
        <div className="h-4 w-4/5 rounded bg-g-100" />
      </div>
    </article>
  );
}

export default function ArtikelDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ArtikelDetailFallback />}>
      <ArtikelContent params={params} />
    </Suspense>
  );
}

async function ArtikelContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getArtikelBySlug(slug);
  if (!a) notFound();

  const { content } = await compileMDX({
    source: a.source,
    options: {
      parseFrontmatter: true,
      mdxOptions: { remarkPlugins: [remarkGfm] },
    },
    components: mdxComponents,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    inLanguage: "id",
    author: { "@type": "Organization", name: "PAPYUS Team — SMAN 28 Jakarta" },
    publisher: { "@type": "Organization", name: "PAPYUS — SMAN 28 Jakarta" },
    image: a.cover,
    url: `/artikel/${a.slug}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="relative isolate overflow-hidden border-b border-line" style={{ backgroundImage: "var(--grad-rembangan)" }}>
        <HeaderVisuals />
        <div className="relative z-10 mx-auto max-w-4xl px-4 pt-10 pb-12 md:px-6 md:pt-14">
          <Link
            href="/artikel"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-g-900 hover:text-g-900"
          >
            ← Kembali ke Artikel
          </Link>
          <Badge className="mt-6 rounded-full bg-g-900 px-3 py-1 text-[11px] font-bold tracking-wider text-y-500">
            {a.category.toUpperCase()}
          </Badge>
          <h1 className="mt-4 max-w-3xl text-3xl leading-[1.1] font-extrabold tracking-tight text-ink md:text-5xl">
            {a.title}
          </h1>
          <p className="mt-4 text-sm font-medium text-ink-2">
            {formatTanggal(a.date)} · PAPYUS Team · {a.readTime}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 pt-8 md:px-6">
        <div className="relative aspect-16/9 overflow-hidden rounded-3xl border border-line bg-g-100">
          <Image
            src={a.cover}
            alt={a.title}
            fill
            priority
            sizes="(max-width: 895px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-[720px] px-4 pb-6 md:px-6">{content}</div>

      <div className="mx-auto max-w-[720px] border-t border-line px-4 py-8 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ShareButtons />
          <Link
            href="/artikel"
            className="text-sm font-bold text-g-900 hover:text-g-900"
          >
            ← Kembali ke Artikel
          </Link>
        </div>
      </div>
    </article>
  );
}
