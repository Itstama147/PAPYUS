import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** PWA — pasang di HP/komputer (Add to Home Screen), NFR lintas device. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PAPYUS — Prototipe Pirolisis untuk Proteksi HPT & Sanitasi Kandang",
    short_name: "PAPYUS",
    description:
      "Media presentasi riset prototipe PAPYUS: pirolisis 4 tahap (400 g daun pepaya → 113 mL kondensat) untuk proteksi Hijauan Pakan Ternak. SMAN 28 Jakarta — FGD & Research Exposure SUGT ITB 2026.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#FAFAF4",
    theme_color: "#14583A",
    lang: "id",
    categories: ["education", "science"],
    icons: [
      { src: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png?v=3", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable.png?v=3", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
