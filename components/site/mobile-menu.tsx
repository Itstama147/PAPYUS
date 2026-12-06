"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DownloadIcon, MenuIcon } from "lucide-react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_LINKS } from "./nav-links";

/**
 * FR-G3 — Sheet nav mobile.
 * Dimuat dinamis (NFR-2): kode base-ui Sheet tidak ikut bundle initial;
 * tombol hamburger muncul setelah hydrate.
 */
export function MobileMenu() {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label="Buka menu navigasi"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="right" className="w-4/5 border-l-border bg-background sm:max-w-sm">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-g-900">
            <span className="flex size-7 items-center justify-center rounded-lg bg-g-900 text-xs font-black text-y-500">
              P
            </span>
            PAPYUS
          </SheetTitle>
          <SheetDescription className="text-xs">
            Prototipe Pirolisis · SMAN 28 Jakarta
          </SheetDescription>
        </SheetHeader>

        <nav className="flex flex-col gap-1 px-4" aria-label="Navigasi mobile">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <SheetClose
                key={link.href}
                render={
                  <Link
                    href={link.href}
                    className={
                      "rounded-xl px-3 py-3 text-base transition-colors " +
                      (active
                        ? "bg-g-100 font-semibold text-g-900"
                        : "font-medium text-ink-2 hover:bg-g-100/60 hover:text-g-900")
                    }
                  />
                }
              >
                {link.label}
              </SheetClose>
            );
          })}
        </nav>

      </SheetContent>
    </Sheet>
  );
}
