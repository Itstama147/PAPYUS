import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MitraLogos } from "@/components/site/mitra-logos";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";

/** FR-X1 cerita proyek · FR-X2 kartu tim · FR-X3 institusi & lomba · FR-X4 CTA. */

export const metadata: Metadata = {
  title: "Tentang & Tim",
  description:
    "Cerita proyek PAPYUS dan tim di baliknya: SMAN 28 Jakarta — FGD & Research Exposure SUGT ITB 2026.",
  openGraph: {
    title: "Tentang & Tim PAPYUS",
    description:
      "Dari panci tekanan bekas sampai dipaparkan di depan Menteri Dikti-Saintek — kisah dua pelajar SMAN 28 Jakarta.",
    images: ["/opengraph-image.png"],
  },
};

// Foto awal dipasang sesuai urutan unggahan; nama file bisa diganti saat pemilihan final.
const ANGGOTA = [
  { nama: "Dryantama Sucipto", peran: "Ketua", kelas: "XII-7", fotoFile: "anggota-1.jpeg" },
  { nama: "Nadeen Aulia Aziza", peran: "Anggota", kelas: "XII-1", fotoFile: "anggota-2.jpeg" },
];

const CERITA = [
  "Saya masih ingat malam pertama kami menyalakan kompor di sudut bengkel sekolah. Di atasnya berdiri bukan alat canggih — hanya panci tekanan bekas yang kami lubangi sendiri, dipasangi termometer, manometer, dan selang menuju wadah berisi es. Malam-malam berikutnya kami bergiliran mencatat suhu setiap lima menit, menahan kantuk sambil berharap angkanya bergerak naik.",
  "Uap pertama muncul di menit ke-20. Tetesan pertama jatuh beberapa menit kemudian — cokelat bening, beraroma tajam. Pada titik itu kami tahu: daun pepaya yang selama ini terbuang bisa berubah menjadi sesuatu yang berguna. Empat puluh lima menit kemudian, 400 g daun telah menjadi 113 mL kondensat, residu padat, dan uap yang kami salurkan.",
  "Momen yang paling membekas datang saat kami memaparkan PAPYUS di depan Menteri Dikti-Saintek Bapak Brian Yuliarto. Beliau tersenyum, bilang “bagus banget”, lalu bercanda menyuruh kami kuliah di China. Kami tertawa — lega sekaligus bersemangat. Bagi kami, malam-malam di bengkel itu mengajarkan satu hal sederhana: inovasi tidak menunggu laboratorium mahal; ia dimulai dari keinginan jujur untuk tidak menyia-nyiakan apa yang orang lain buang.",
];

export default function TentangPage() {
  return (
    <>
      <PageHeader
        badge="TENTANG PROYEK & TIM"
        title="Cerita & Tim PAPYUS"
        lead="Dari panci tekanan bekas sampai dipaparkan di depan Menteri Dikti-Saintek — kisah dua pelajar SMAN 28 Jakarta."
      />

      {/* FR-X1 — Cerita proyek */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="max-w-3xl">
            <Badge className="rounded-full bg-g-100 px-3 py-1 text-[11px] font-bold text-g-900">
              CERITA PROYEK
            </Badge>
            <h2 className="mt-3 text-2xl font-extrabold text-ink md:text-3xl">
              Satu panci, empat puluh lima menit, keyakinan baru
            </h2>
            <div className="mt-5 space-y-4">
              {CERITA.map((p, i) => (
                <p key={i} className="text-[16.5px] leading-[1.8] text-ink-2">
                  {p}
                </p>
              ))}
            </div>
            <blockquote className="mt-8 rounded-r-3xl border-l-4 border-[#FFD93D] bg-y-100/60 px-6 py-6 text-xl leading-snug font-bold text-ink md:text-2xl">
              “Inovasi tidak menunggu laboratorium mahal; ia dimulai dari keinginan jujur untuk
              tidak menyia-nyiakan apa yang orang lain buang.”
            </blockquote>
          </div>

          <figure className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line shadow-sm lg:col-start-2 lg:aspect-auto">
            <Image
              src="/images/proyek/cerita-proyek.jpeg?v=3"
              alt="Dokumentasi proyek PAPYUS"
              fill
              sizes="(max-width: 1023px) 100vw, 320px"
              className="object-cover"
            />
          </figure>

        </div>
      </section>

      {/* FR-X2 — Kartu tim */}
      <section className="border-y border-line" style={{ backgroundImage: "var(--grad-pagi)" }}>
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <Badge className="rounded-full bg-white/70 px-3 py-1 text-[11px] font-bold text-g-900">
            TIM PAPYUS
          </Badge>
          <h2 className="mt-3 text-2xl font-extrabold text-ink md:text-3xl">
            Dua siswa, satu pembimbing
          </h2>

          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {ANGGOTA.map((m) => (
              <li
                key={m.nama}
                tabIndex={0}
                className="group relative overflow-hidden rounded-3xl border border-line bg-white p-6 pb-16 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-g-900/10 focus-within:-translate-y-1 focus-within:shadow-lg focus-visible:ring-3 focus-visible:ring-g-700/40 focus-visible:outline-none"
              >
                {m.fotoFile ? (
                  <Image
                    src={`/images/tim/${m.fotoFile}?v=3`}
                    alt={`Foto ${m.nama}`}
                    width={64}
                    height={64}
                    className="size-16 rounded-full object-cover"
                  />
                ) : (
                  <span
                    role="img"
                    aria-label={`Placeholder foto ${m.nama}`}
                    className="grid size-16 place-items-center rounded-full border-2 border-dashed border-g-700/45 bg-g-100 text-g-900"
                  >
                    <ImageIcon className="size-6" aria-hidden />
                  </span>
                )}
                <p className="mt-4 text-base leading-snug font-extrabold text-ink">{m.nama}</p>
                <p className="mt-1 text-xs font-bold text-muted-foreground">Kelas {m.kelas}</p>
                {/* Peran: muncul saat hover/fokus; selalu terlihat di perangkat sentuh */}
                <span className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-2 rounded-full bg-g-900 px-3 py-1.5 text-center text-xs font-bold text-y-500 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
                  {m.peran}
                </span>
                <span className="sr-only">— {m.peran}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col items-start gap-4 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-center">
            <Image
              src="/images/tim/guru-pembimbing.jpeg?v=3"
              alt="Foto guru pembimbing"
              width={64}
              height={64}
              className="size-16 shrink-0 rounded-full object-cover"
            />
            <div>
              <p className="text-xs font-black tracking-widest text-g-900 uppercase">
                Guru Pembimbing
              </p>
              <p className="mt-1 text-lg font-extrabold text-ink">
                Muhammad Arif Harahap, S.T.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FR-X3 — Institusi & lomba */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-card p-6 md:p-8">
            <div className="flex items-center gap-4">
              <Image
                src="/images/sekolah/sekolah.jpeg?v=3"
                alt="Foto sekolah PAPYUS"
                width={64}
                height={64}
                className="size-16 shrink-0 rounded-full object-cover"
              />
              <div>
                <p className="text-xl font-extrabold text-ink">SMAN 28 Jakarta</p>
                <p className="text-sm font-medium text-muted-foreground">Jakarta Selatan</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-2">
              Sekolah tempat prototipe ini dirancang, diuji, dan dipresentasikan — dari bengkel
              sekolah menuju Riset Expo SUGT ITB 2026 di Bandung.
            </p>
          </div>

          <div
            className="rounded-3xl border border-line p-6 md:p-8"
            style={{ backgroundImage: "var(--grad-taman)", backgroundSize: "cover" }}
          >
            <Badge className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold text-g-900">
              FGD &amp; RESEARCH EXPOSURE
            </Badge>
            <p className="mt-4 text-lg leading-snug font-extrabold text-ink">
              SUGT ITB 2026 — Bandung, 6–9 Desember 2026
            </p>
            <p className="mt-2 text-sm leading-relaxed font-medium text-ink-2">
              Seminar riset, FGD Evaluasi &amp; STEM Planning, serta Riset Expo prototipe dan
              poster di Hotel Harris Ciumbuleuit &amp; ITB Ganesha.
            </p>
            <hr className="my-4 border-g-900/15" />
            <p className="text-[11px] font-black tracking-widest text-g-900 uppercase">
              Riwayat prestasi
            </p>
            <ul className="mt-2 space-y-1.5 text-sm font-medium text-ink-2">
              <li>IIUM Robotic Competition 2025 — Medali Perak</li>
              <li>ASEAN Robotic Day 2025 — PJ Robot Creative</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Logo mitra & institusi pendukung */}
      <section className="mx-auto max-w-7xl px-4 pb-12 md:px-6 md:pb-16">
        <MitraLogos label="Mitra &amp; institusi pendukung" />
      </section>

      {/* FR-X4 — CTA penutup */}
      <section style={{ backgroundImage: "var(--grad-rembangan)" }}>
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-4 py-12 md:flex-row md:items-center md:justify-between md:px-6 md:py-14">
          <div>
            <h2 className="text-xl font-extrabold text-ink md:text-2xl">
              Lihat teknologinya bekerja
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-ink-2">
              Empat tahap, satu aliran — dari reaktor ke kondensat siap pakai.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/teknologi"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-g-900 px-6 font-semibold text-white hover:bg-g-700",
              )}
            >
              Jelajahi Teknologi →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
