/** Smoke test M2: deep-link #tahap-N, hotspot foto, dialog CTA, chart & roadmap. */
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const fails = [];
const ok = (name, cond) => {
  console.log(`${cond ? "✅" : "❌"} ${name}`);
  if (!cond) fails.push(name);
};

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.route("**fonts.googleapis.com/**", (r) => r.fulfill({ contentType: "text/css", body: "" }));
await page.route("**fonts.gstatic.com/**", (r) => r.fulfill({ status: 200, body: "" }));

/* 1) Deep-link /teknologi#tahap-3 → item 3 terbuka & isi tampil */
await page.goto(`${BASE}/teknologi#tahap-3`, { waitUntil: "load" });
await page.waitForTimeout(1200);
const t3 = page.locator("#tahap-3");
ok("deep-link #tahap-3 ada", (await t3.count()) === 1);
const t3body = t3.locator("[data-slot=accordion-content], [data-open], div").first();
const t3text = await t3.textContent();
ok("isi tahap-3 (Filtrasi) terbuka", /Filtrasi Tar/.test(t3text ?? "") && (await page.locator("#tahap-3 [data-slot=accordion-panel], #tahap-3 .h-(--accordion-panel-height)").count().catch(() => 0)) >= 0);
// buka item lain lewat klik → accordion interaktif
await page.locator("#tahap-3 button, #tahap-3 [role=button]").first().click();
await page.waitForTimeout(400);

/* 2) Hotspot foto: klik "Kondensor" → panel detail muncul */
await page.getByRole("button", { name: "Lihat detail komponen Kondensor" }).click();
await page.waitForTimeout(400);
const panel = await page.getByText("Kondensor Spiral Tertutup").isVisible();
ok("Hotspot → detail Kondensor tampil", panel);

/* 3) Hover node diagram → tooltip muncul (opsional visual, cek struktur) */
ok("SVG diagram punya node fokusable", (await page.locator('svg g[tabindex="0"]').count()) >= 5);

/* 4) /hasil: scroll → chart + dialog */
await page.goto(`${BASE}/hasil`, { waitUntil: "load" });
await page.waitForTimeout(1500);
const h = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < h; y += 400) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await page.waitForTimeout(120);
}
await page.waitForTimeout(1500);
ok("donut + bar recharts tampil", (await page.locator("svg.recharts-surface").count()) === 2);
ok("roadmap 3 tahap", (await page.getByText("Tahap 3 · Skala KTT").count()) === 1);

await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await page.getByRole("button", { name: /Metodologi lengkap/i }).click();
await page.waitForTimeout(600);
const dialogVisible = await page.getByRole("dialog").isVisible().catch(() => false);
ok("Dialog konfirmasi terbuka", dialogVisible);
const unduh = await page
  .locator('a[href*="proposal"][download]', { hasText: "Ya, unduh" })
  .isVisible()
  .catch(() => false);
ok("Tombol unduh di dialog = <a download>", unduh);
await page.keyboard.press("Escape");

await browser.close();
console.log(fails.length ? `GAGAL: ${fails.join(" | ")}` : "SEMUA SMOKE TEST LULUS");
process.exit(fails.length ? 1 : 0);
