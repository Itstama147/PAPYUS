import { chromium } from "playwright";

/** M4 · NFR-5 — keyboard: Tab menjangkau elemen interaktif, fokus terlihat, Enter membuka. */
const BASE = process.env.BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
let fails = 0;
const ok = (c, l) => {
  console.log(`${c ? "✅" : "❌"} ${l}`);
  if (!c) fails++;
};

await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

// 1. Tab 12× — kumpulkan activeElement + pastikan fokus terlihat (outline/ring)
const seen = [];
let focusVisibleOk = true;
for (let i = 0; i < 12; i++) {
  await page.keyboard.press("Tab");
  const info = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return null;
    const cs = getComputedStyle(el);
    const hasOutline = cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0;
    const hasRing =
      (cs.boxShadow || "").includes("ring") ||
      (cs.boxShadow || "").match(/rgba?\([^)]+\)/) !== null;
    return {
      tag: el.tagName,
      text: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40),
      visibleFocus: hasOutline || hasRing,
    };
  });
  if (info) seen.push(info);
  if (info && !info.visibleFocus) focusVisibleOk = false;
}
ok(seen.length >= 10, `Tab menjangkau ≥10 elemen (dapat ${seen.length})`);
ok(focusVisibleOk, "setiap elemen fokus punya indikator focus-visible");
console.log(
  "  urutan fokus awal:",
  seen.slice(0, 6).map((s) => `${s.tag}:${s.text}`).join(" → "),
);

// 2. Enter pada link nav pertama berfungsi (navigasi)
const navLink = page.getByRole("link", { name: "Teknologi", exact: true }).first();
await navLink.focus();
await page.keyboard.press("Enter");
await page.waitForURL(/teknologi/, { timeout: 5000 }).catch(() => {});
ok(page.url().includes("/teknologi"), "Enter pada link nav → navigasi");

// 3. Sheet mobile: Buka dengan keyboard, Escape menutup (FR-G3)
await page.setViewportSize({ width: 375, height: 812 });
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
const menuBtn = page.getByRole("button", { name: /buka menu|menu navigasi|toggle/i }).first();
const menuCount = await menuBtn.count();
if (menuCount) {
  await menuBtn.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(600);
  const sheetOpen = await page.locator('[data-slot="sheet-content"], [role="dialog"]').count();
  ok(sheetOpen > 0, "Sheet mobile terbuka via keyboard");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  const stillOpen = await page.locator('[data-slot="sheet-content"] [data-slot="sheet-title"], [role="dialog"]').count();
  ok(stillOpen === 0 || (await page.locator("[data-open]").count()) === 0, "Escape menutup sheet");
} else {
  ok(false, "tombol menu mobile ditemukan");
}

await browser.close();
process.exit(fails ? 1 : 0);
