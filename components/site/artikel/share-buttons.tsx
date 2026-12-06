"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * FR-A5 — salin tautan + “← Kembali ke Artikel”.
 * Pratinjau iframe bisa memblokir Clipboard API → fallback tampil URL manual.
 */
export function ShareButtons() {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function salin() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("copied");
      setTimeout(() => setStatus((s) => (s === "copied" ? "idle" : s)), 2500);
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        type="button"
        variant="outline"
        onClick={salin}
        className="rounded-full font-semibold"
      >
        🔗 Salin tautan
      </Button>
      <span aria-live="polite" className="text-sm font-medium text-g-900">
        {status === "copied" && "Tautan disalin!"}
      </span>
      {status === "manual" && (
        <input
          readOnly
          value={typeof window !== "undefined" ? window.location.href : ""}
          onFocus={(e) => e.currentTarget.select()}
          aria-label="Tautan artikel (salin manual)"
          className="min-w-0 flex-1 rounded-full border border-line bg-white px-4 py-2 text-sm text-ink-2"
        />
      )}
    </div>
  );
}
