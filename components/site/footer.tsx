import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { NAV_LINKS } from "./nav-links";
import { MitraLogos } from "@/components/site/mitra-logos";

/**
 * FR-G4 — Footer “Malam”: latar #151A17 + glow radial hijau & kuning (tanpa ungu).
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#151A17] text-[#FAFAF4]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 -right-20 size-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(92,196,106,0.5), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-16 size-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,217,61,0.38), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            {/* Warna alas logo disamakan persis dengan footer; detail putih pada logo tetap terbaca. */}
            <Link href="/" className="inline-flex rounded-2xl bg-[#151A17] p-2.5" aria-label="PAPYUS — Beranda">
              <Image
                src="/logo-papyus.png?v=3"
                alt="PAPYUS"
                width={881}
                height={331}
                loading="lazy"
                className="h-6 w-auto"
              />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-white/60">
              Pyrolytic Agro-livestock Processor for Yielding Used-biomass Solutions —
              proteksi Hijauan Pakan Ternak &amp; bio-sanitasi kandang.
            </p>
            <Badge className="mt-4 rounded-full bg-y-500 px-2.5 py-1 text-[10px] font-bold text-[#3A2C02] hover:bg-y-500">
              FGD &amp; Research Exposure SUGT ITB 2026
            </Badge>
            <p className="mt-2 text-[11px] text-white/50">
              6–9 Desember 2026 · Hotel Harris Ciumbuleuit &amp; ITB Ganesha, Bandung
            </p>
          </div>

          {/* Navigasi */}
          <nav aria-label="Navigasi footer">
            <h3 className="text-xs font-bold tracking-widest text-y-500 uppercase">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/70 transition-colors hover:text-y-500"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sumber daya */}
          <div>
            <h3 className="text-xs font-bold tracking-widest text-y-500 uppercase">
              Sumber Daya
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/hasil" className="transition-colors hover:text-y-500">
                  Data Hasil Uji
                </Link>
              </li>
              <li>
                <Link href="/artikel" className="transition-colors hover:text-y-500">
                  Artikel &amp; Wawasan
                </Link>
              </li>
            </ul>
          </div>

          {/* Institusi & kontak */}
          <div>
            <h3 className="text-xs font-bold tracking-widest text-y-500 uppercase">
              Institusi &amp; Tim
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>SMAN 28 Jakarta · Jakarta Selatan</li>
              <li>Ketua: Dryantama Sucipto (XII-7)</li>
              <li>Anggota: Nadeen Aulia Aziza (XII-1)</li>
              <li>Guru Pembimbing: M. Arif Harahap, S.T.</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-10">
          <MitraLogos label="Didukung oleh" tone="dark" />
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 PAPYUS Team — SMAN 28 Jakarta. Dibuat untuk kegiatan FGD &amp; Research Exposure SUGT ITB 2026.</p>
          <p className="text-white/60 italic">
            “FGD &amp; Research Exposure SUGT ITB 2026 · 6–9 Desember 2026, Bandung”
          </p>
        </div>
      </div>
    </footer>
  );
}
