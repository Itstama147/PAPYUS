import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ArtikelMeta, Kategori } from "@/lib/artikel-meta";

/**
 * Koleksi artikel MDX statis (`/content/artikel/*.mdx`) — FR-A4.
 * Tanpa CMS; frontmatter: title, date, category, cover, excerpt, readTime.
 * Server-only (node:fs); tipe/konstanta bersama ada di `lib/artikel-meta.ts`.
 */

export { KATEGORI, formatTanggal } from "@/lib/artikel-meta";
export type { ArtikelMeta, Kategori } from "@/lib/artikel-meta";

export interface ArtikelFull extends ArtikelMeta {
  source: string;
}

const DIR = path.join(process.cwd(), "content", "artikel");
const SLUG_RE = /^[a-z0-9-]+$/;
const KATEGORI_VALID: readonly string[] = ["Peternakan", "Rekayasa", "Laboratorium"];

function parseFile(slug: string, raw: string): ArtikelFull {
  const { data, content } = matter(raw);
  const kategori = String(data.category ?? "");
  if (!KATEGORI_VALID.includes(kategori)) {
    throw new Error(`Artikel ${slug}: kategori tidak valid "${kategori}"`);
  }
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    category: kategori as Kategori,
    cover: String(data.cover ?? ""),
    excerpt: String(data.excerpt ?? ""),
    readTime: String(data.readTime ?? ""),
    source: content,
  };
}

/** Semua artikel, terbaru dahulu. */
export function getArtikelList(): ArtikelFull[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parseFile(f.replace(/\.mdx$/, ""), fs.readFileSync(path.join(DIR, f), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Satu artikel; null bila slug tidak ada / tidak aman. */
export function getArtikelBySlug(slug: string): ArtikelFull | null {
  if (!SLUG_RE.test(slug)) return null;
  const file = path.join(DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  return parseFile(slug, fs.readFileSync(file, "utf8"));
}
