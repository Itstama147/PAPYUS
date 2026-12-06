"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import { KATEGORI, formatTanggal, type ArtikelMeta, type Kategori } from "@/lib/artikel-meta";

/**
 * FR-A2 filter kategori (tanpa reload) + FR-A3 grid kartu:
 * 3 kolom ≥1024 · 2 kolom 768–1023 · 1 kolom <768 · hover lift + zoom gambar 3%.
 */
export function ArticleGrid({ items }: { items: ArtikelMeta[] }) {
  const [aktif, setAktif] = useState<(typeof KATEGORI)[number]>("Semua");
  const tampil = useMemo(
    () => (aktif === "Semua" ? items : items.filter((a) => a.category === aktif)),
    [items, aktif],
  );

  return (
    <div>
      {/* FR-A2 — badge filter kategori */}
      <div
        role="group"
        aria-label="Filter kategori artikel"
        className="flex flex-wrap gap-2 pb-8"
      >
        {KATEGORI.map((k) => {
          const on = k === aktif;
          return (
            <Button
              key={k}
              type="button"
              size="sm"
              aria-pressed={on}
              onClick={() => setAktif(k)}
              className={
                on
                  ? "rounded-full bg-g-900 px-4 font-semibold text-white hover:bg-g-700"
                  : "rounded-full border border-line bg-white px-4 font-semibold text-ink hover:bg-g-100"
              }
            >
              {k}
            </Button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {tampil.length} artikel ditampilkan pada kategori {aktif}.
      </p>

      {tampil.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line bg-card px-6 py-10 text-center text-ink-2">
          Belum ada artikel pada kategori <b>{aktif}</b>.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tampil.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/artikel/${a.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-g-300 hover:shadow-lg hover:shadow-g-900/10 focus-visible:ring-3 focus-visible:ring-g-700/40 focus-visible:outline-none"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-g-100">
                  <Image
                    src={a.cover}
                    alt={a.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold tracking-wide text-g-900 backdrop-blur-sm">
                    {a.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h2 className="line-clamp-2 text-lg leading-snug font-extrabold text-g-900 transition-colors group-hover:text-g-900">
                    {a.title}
                  </h2>
                  <p className="line-clamp-3 text-sm leading-relaxed text-ink-2">{a.excerpt}</p>
                  <p className="mt-auto pt-2 text-xs font-medium text-muted-foreground">
                    {formatTanggal(a.date)} · {a.readTime}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** FR-A6 — kondisi kosong (daftar artikel belum ada). */
export function EmptyArtikel() {
  return (
    <div className="rounded-3xl border border-dashed border-line bg-card px-6 py-14 text-center">
      <p className="text-lg font-extrabold text-ink">Artikel pertama sedang disiapkan</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-2">
        Tim sedang menulis catatan riset pertama. Sambil menunggu, kamu bisa melihat data uji
        lengkap PAPYUS di halaman hasil.
      </p>
      <Link
        href="/hasil"
        className={cn(
          buttonVariants(),
          "mt-6 rounded-full bg-g-900 px-6 font-semibold text-white hover:bg-g-700",
        )}
      >
        Lihat Hasil Uji →
      </Link>
    </div>
  );
}
