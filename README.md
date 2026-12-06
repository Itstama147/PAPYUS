# PAPYUS WebApp

Media presentasi riset prototipe **PAPYUS** — FGD & Research Exposure SUGT ITB 2026.
Dibangun sesuai `PRD_WebApp_PAPYUS.md` (v1.0).

## Stack
- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** (Base UI) — token palet **“PAPYUS Sunrise”** (`app/globals.css`)
- **MDX** konten artikel (`next-mdx-remote` + `gray-matter` + `remark-gfm`) — statis, tanpa CMS (FR-A4)
- **PWA** — `app/manifest.ts` (installable di HP/komputer: standalone, ikon 192/512/maskable, theme-color) + **bilah Unduh menempel di bawah** khusus HP (wireframe ACC)
- **Motion** — animasi *masuk & keluar*: sheet (geser+fade dua arah), dialog (zoom+fade 200 ms dua arah), accordion (tinggi turun/bertahap + chevron 180° dua arah), tabs (**panel masuk fade-slide + panel lama fade-slide keluar** via `data-ending-style`); hover: tombol terangkat, logo membesar, kartu lift+zoom, link “→” geser; **hover-out**: tooltip diagram fade+terangkat (200 ms), chip peran kartu tim fade turun — semua `motion-safe`/`prefers-reduced-motion`
- **Plus Jakarta Sans** variable 200–800 **self-host** (`app/fonts/*.woff2` + `next/font/local`) — nol request eksternal saat load (M4/NFR-1)
- **lucide-react** icon · animasi **ReactBits** (GradientWaves · SplitText · CountUp) di Beranda — dimuat **dinamis pasca-hydrate** (NFR-2: bundle initial **≤ 204.800 B / 200 KiB** — terukur: Beranda 203.951 B · Teknologi 203.393 B · Hasil 204.587 B; lantai framework Next ≈ 202 KB)

## Menjalankan
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (16 route, lolos TS)
# ⚠️ JANGAN jalankan `npm run build` selagi `npm run dev` masih hidup —
#    cache .next dev & build saling tindih → error modul basi di browser.
#    Hentikan dev dulu, build, lalu nyalakan lagi (atau hapus .next).
node scripts/check-console.mjs   # QA console (butuh server jalan)
node scripts/smoke-m2.mjs        # smoke test fitur M2  (BASE_URL env opsional)
node scripts/smoke-m3.mjs        # smoke test fitur M3 (BASE_URL env opsional)
# — suite M4 (semua menerima BASE_URL, default localhost:3000) —
node scripts/a11y.mjs            # axe-core WCAG 2.x A/AA di 6 halaman
node scripts/responsive.mjs      # overflow 375/390/768/1024/1440 px × 6 halaman
node scripts/keyboard.mjs        # Tab/Enter/Escape + focus terlihat
node scripts/crossbrowser.mjs    # Firefox + WebKit (NFR-12)
node scripts/motion-test.mjs     # uji animasi masuk + hover + reduced-motion (13 asersi)
node scripts/exit-verify.mjs     # uji animasi KELUAR: tabs, tooltip, chip, accordion (8 asersi)
npm start          # serve build produksi
```

## Struktur (M3)
```
app/
  layout.tsx            # root: metadata id, Navbar/Footer global, noscript reveal
  page.tsx              # Beranda urutan FR-B7: hero → masalah → stepper → sorotan → artikel → CTA
  teknologi/page.tsx    # FR-T1–T6: diagram SVG, eksplor foto prototipe (revisi FR-T3), accordion 5 tahap, safety
  hasil/page.tsx        # FR-H1–H8: donut+bar Recharts, kartu, tabel, roadmap, dialog unduh
  artikel/page.tsx      # FR-A1–A6: hero tipografi, filter kategori, grid kartu, kondisi kosong
  artikel/[slug]/page.tsx  # FR-A5–A7: detail MDX + JSON-LD Article + SEO frontmatter
  tentang/page.tsx      # FR-X1–X4: cerita humanis, kartu tim, institusi/kegiatan, CTA
  sitemap.ts robots.ts  # NFR-8 SEO dasar
components/ui/          # shadcn: button, badge, card, sheet, separator, tabs, accordion, alert, table, dialog, tooltip
components/site/        # navbar, footer, page-header, nav-links, reveal, client-only, lazy-view
components/site/home/   # hero + sections Beranda + animated (reactbits lazy)
components/site/teknologi/  # flow-diagram, component-explorer (foto+hotspot), steps-accordion, widgets (lazy), static-fallbacks
components/site/hasil/      # charts (Recharts), charts-section (lazy), tables, proposal-cta/dialog
components/site/artikel/ # mdx-components (tipografi+Callout+Fig), article-grid (filter client), share-buttons
content/artikel/        # 3 artikel MDX + frontmatter (title, date, category, cover, excerpt, readTime)
lib/artikel.ts          # loader fs + frontmatter (server) · lib/artikel-meta.ts (tipe aman client)
public/images/artikel/  # cover WebP 16:10 ≤250 KB (NFR-3)
scripts/                # check-console.mjs (QA console) · smoke-m2.mjs · smoke-m3.mjs · hydrate-check.mjs
public/proposal.pdf     # PLACEHOLDER — ganti dengan Proposal PDF final
```

**Pola NFR-2 (bundle initial ≤ 200 KiB):** komponen berat (reactbits, Recharts, dialog,
tabs/accordion) di-import `dynamic()` di dalam wrapper client yang men-render
`fallback` SSR — chunk-nya keluar dari initial HTML; konten fallback = HTML murni
(tanpa-JS/SEO tetap utuh). Chrome/hero/CTA chart = server component; leaf client
sesedikit mungkin (`HeroTitle`, `HeroWaves`, `AnimatedNumber`, `ProposalDownload`).
Logo navbar/footer tetap `next/image` (NFR-3) — penting: modul `image-component`
harus selalu terdaftar di grafik dev agar tab lama tidak error pabrik modul.
Ukuran terukur: Beranda **203.951 B** · Teknologi **203.393 B** · Hasil **204.587 B** ·
Artikel **204.564 B** · Detail artikel **203.682 B** · Tentang **203.030 B**.

## Aturan konten (wajib)
Semua angka = **data kanonik batch 400 g** (PRD §5.3): 113 mL · 82 g · 56 g · 45 menit ·
72%/48 jam (69,9% Abbott) · pH 3,42 · TDS 22,6 ppm.
Dilarang tampil: 1.500 g · 325 mL · 430 g · 86 g · 1.860 ppm · steel wool.

Ganti file proposal: taruh PDF final bernama `public/proposal.pdf`
(nama file proposal: `NamaKetua_Sekolah_JudulPrototype.pdf`).

## Deploy (gratis)
**Vercel (disarankan):**
```bash
npm i -g vercel && vercel   # ikuti wizard → URL publik *.vercel.app
```
Setelah dapat URL produksi, set `NEXT_PUBLIC_SITE_URL=https://<url-produkmu>` di
env Vercel (dipakai `metadataBase` untuk og:image/logo saat dibagikan).
atau push ke GitHub → import di vercel.com/netlify.com (framework: Next.js, build: `next build`).

## Peta fase
| Fase | Status |
|---|---|
| M0 Fondasi (repo, token, nav/footer, deploy awal) | ☑ |
| M1 Beranda lengkap + animasi ReactBits | ☑ |
| M2 Teknologi + Hasil (tabs, diagram, chart) | ☑ |
| M3 Artikel (MDX) + Tentang | ☑ |
| M4 Polish (a11y, motion, SEO, QA angka) | ☑ |
| M5 Peluncuran (QR, uji pameran) | ☐ |

## Hasil QA M4 (terverifikasi)
| Uji | Hasil |
|---|---|
| axe-core WCAG2 A/AA · 6 halaman | **0 pelanggaran** (perbaikan: `text-g-700`→`g-900` AA, label aria, `ol>li` nesting, tabel scroll focusable) |
| Overflow 5 lebar × 6 halaman | **30/30** (perbaikan `min-w-0` grid item tabel hasil) |
| Keyboard (NFR-5) | **5/5** — Tab, focus ring, Enter, sheet Escape |
| Reduced-motion (NFR-6) | sweep global CSS + handler bawaan reactbits — konten tetap terlihat,10/10 reveal opacity=1 |
| Console **produksi** ×6 halaman | **0 error** · log server bersih |
| LCP (produksi) | **188 ms desktop / 132 ms mobile** (target <2,5 dtk) |
| Firefox + WebKit (NFR-12) | **12/12** (Edge/Chrome = chromium ✓) |
| QA angka Outline/PRD ↔ web | kanonik lengkap · banned **0** |
| Tautan Unduh (Navbar/CTA/Hasil/Footer) | ada di **semua** halaman + **bilah bawah HP** ✓ |
| Motion masuk+hover (`motion-test.mjs`) | **13/13** — hover CTA/logo, chevron accordion, panel tabs, sheet, dialog, reduced-motion |
| Motion keluar (`exit-verify.mjs`) | **8/8** — dialog fade-out bertahap→unmount, tooltip hover-out (op0.42 @70 ms + geser), chip peran, accordion (33→14 px `accordion-up`) |
| FR-T3 revisi (permintaan pengguna) | Tabs+cutaway → **foto prototipe asli +4 hotspot klik** (`prototipe-eksplor.webp` 48 KB); fallback no-JS = tabel spec statis |
| `sitemap`/`robots`/OG | 200 ✓ · og:image 153 KB ✓ |

Catatan: CTA navigasi kini `<Link>` murni (role **link**, bukan `role="button"` Base UI);
`DialogClose` tetap Button (harus menutup dialog). Dev-advisori `params/Suspense` pada
`/artikel/[slug]` hanya muncul di log dev (build statis & produksi bersih).
