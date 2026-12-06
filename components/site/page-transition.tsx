"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Lightweight route fades without an animation runtime: internal links fade out
 * before App Router navigation, and the new route fades in. Hash/download/external
 * links keep their native behavior.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const shell = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    busy.current = false;
    const element = shell.current;
    if (!element) return;
    element.classList.remove("route-transition-exiting", "route-transition-entering");
    void element.offsetWidth;
    element.classList.add("route-transition-entering");
    const timer = window.setTimeout(() => element.classList.remove("route-transition-entering"), 240);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;

      const next = new URL(anchor.href, window.location.href);
      if (next.origin !== window.location.origin || next.pathname === window.location.pathname || busy.current) return;

      event.preventDefault();
      busy.current = true;
      shell.current?.classList.remove("route-transition-entering");
      shell.current?.classList.add("route-transition-exiting");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(() => {
        router.push(`${next.pathname}${next.search}${next.hash}`);
        // If navigation is rejected or unchanged, restore the page rather than leaving it faded.
        window.setTimeout(() => {
          if (window.location.pathname === next.pathname) return;
          busy.current = false;
          shell.current?.classList.remove("route-transition-exiting");
          shell.current?.classList.add("route-transition-entering");
        }, 900);
      }, reduce ? 0 : 180);
    };
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [router]);

  return <div ref={shell} className="route-transition-shell">{children}</div>;
}
