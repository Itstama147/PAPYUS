/** Tipe & konstanta artikel yang aman dipakai client & server (tanpa fs). */

export const KATEGORI = ["Semua", "Peternakan", "Rekayasa", "Laboratorium"] as const;
export type Kategori = "Peternakan" | "Rekayasa" | "Laboratorium";

export interface ArtikelMeta {
  slug: string;
  title: string;
  date: string; // "YYYY-MM-DD" (string — hindari mismatch render Date)
  category: Kategori;
  cover: string;
  excerpt: string;
  readTime: string;
}

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

/** Tanggal gaya editorial: 12 Okt 2026 (tanpa Intl → deterministik). */
export function formatTanggal(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${Number(d)} ${BULAN[Number(m) - 1]} ${y}`;
}
