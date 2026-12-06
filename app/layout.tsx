import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PageTransition } from "@/components/site/page-transition";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "PAPYUS — Prototipe Pirolisis untuk Proteksi Hijauan Pakan Ternak",
    template: "%s — PAPYUS",
  },
  description:
    "Media presentasi riset prototipe PAPYUS: pirolisis 4 tahap (400 g daun pepaya → 113 mL kondensat + 82 g residu) untuk proteksi Hijauan Pakan Ternak bebas residu sintetik dan bio-sanitasi kandang. SMAN 28 Jakarta — FGD & Research Exposure SUGT ITB 2026.",
  openGraph: {
    title: "PAPYUS — Prototipe Pirolisis untuk Proteksi HPT & Sanitasi Kandang",
    description:
      "Dari limbah daun pepaya menjadi bio-insektisida HPT & aditif kandang dalam 45 menit. Diuji pada 400 ekor Oxya hyla — 72% mortalitas 48 jam.",
    type: "website",
    locale: "id_ID",
    siteName: "PAPYUS WebApp",
  },
};

/* Plus Jakarta Sans self-host (M4/NFR-1) — tanpa request eksternal */
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-sans",
  fallback: ["Segoe UI", "system-ui", "sans-serif"],
});

/** Warna chrome browser di HP (NFR lintas device). */
export const viewport: Viewport = { themeColor: "#FAFAF4" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  /* NFR-8 — structured data WebSite */
  const websiteLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PAPYUS",
    alternateName: "Pyrolytic Agro-livestock Processor for Yielding Used-biomass Solutions",
    url: siteUrl,
    inLanguage: "id",
    publisher: {
      "@type": "Organization",
      name: "PAPYUS — SMAN 28 Jakarta",
      logo: `${siteUrl}/icon.png`,
    },
  });
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-[5.25rem] sm:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: websiteLd }}
        />
        {/* NFR-6 — tanpa JS, konten reveal tetap terlihat */}
        <noscript>
          <style>{`.reveal-el{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        {/* CTA unduh menempel di bawah — khusus HP (wireframe ACC) */}
        <Footer />
      </body>
    </html>
  );
}
