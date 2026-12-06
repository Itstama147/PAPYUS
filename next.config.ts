import type { NextConfig } from "next";

const staticExport = process.env.PAPYUS_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  /* Set PAPYUS_STATIC_EXPORT=1 saat membangun bundle HTML statis. */
  ...(staticExport
    ? { output: "export" as const, trailingSlash: true, images: { unoptimized: true } }
    : {
        images: {
          // Cache-busting ?v=3 pada aset lokal harus diizinkan eksplisit,
          // jika tidak next/image menolak URL berquery saat build.
          localPatterns: [
            { pathname: "/**" },
            { pathname: "/**", search: "?v=3" },
          ],
        },
      }),
  // cacheComponents/partialPrefetching DIMATIKAN: tidak kompatibel dengan
  // export const dynamic = "force-static" pada manifest/robots/sitemap.
  // Izinkan origin preview Arena (HMR cross-origin) — pola wildcard subdomain.
  allowedDevOrigins: [
    "**.e2b.app",
    "**.arena.site",
    "3000-ijie128ew1vq883d3rigc.e2b.app",
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(staticExport
    ? {}
    : {
        async headers() {
          /* Dev-only: dokumen & aset no-store — hindari cache basi saat HMR. */
          if (process.env.NODE_ENV !== "development") return [];
          return [
            {
              source: "/:path*",
              headers: [{ key: "Cache-Control", value: "no-store" }],
            },
            {
              source: "/_next/:path*",
              headers: [{ key: "Cache-Control", value: "no-store" }],
            },
          ];
        },
      }),
};

export default nextConfig;
