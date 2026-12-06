"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DownloadIcon } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { NAV_LINKS } from "./nav-links";

/**
 * FR-G1 navbar sticky · FR-G2 route aktif · FR-G3 sheet mobile.
 * FR-G3 dimuat dinamis (NFR-2) — kode Sheet base-ui di luar bundle initial.
 */
const MobileMenu = dynamic(
  () => import("./mobile-menu").then((m) => ({ default: m.MobileMenu })),
  { ssr: false },
);
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "sticky top-0 z-40 transition-all duration-200 " +
        (scrolled
          ? "border-b border-line bg-background/85 backdrop-blur-md shadow-[0_2px_14px_rgba(21,26,23,0.06)]"
          : "border-b border-transparent bg-background/40 backdrop-blur-sm")
      }
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 transition-transform duration-300 hover:scale-105 motion-reduce:transition-none"
        >
          {/* Logo resmi PAPYUS via next/image (NFR-3) — juga memastikan modul
              image-component selalu terdaftar di graph client (memori error
              “module factory is not available” pada tab lama). */}
          <Image
            src="/logo-papyus.png?v=2"
            alt="PAPYUS"
            width={881}
            height={331}
            priority
            className="h-7 w-auto md:h-8"
          />
          <span aria-hidden="true" className="hidden rounded-full border border-g-300 bg-g-100 px-2 py-0.5 text-[10px] font-bold text-g-900 sm:inline">
            SUGT ITB 2026
          </span>
        </Link>

        {/* Menu desktop */}
        <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  "rounded-full px-3 py-1.5 text-sm transition-colors " +
                  (active
                    ? "font-semibold text-g-900 bg-g-100"
                    : "font-medium text-ink-2 hover:bg-g-100/60 hover:text-g-900")
                }
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* FR-G3 — Sheet nav mobile (dimuat dinamis setelah hydrate) */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
