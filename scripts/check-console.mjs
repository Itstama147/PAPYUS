/**
 * QA console: buka Beranda, kumpulkan console.error & pageerror,
 * termasuk saat menu mobile (Sheet) dibuka. Exit 1 bila ada error.
 *
 * Pakai:  node scripts/check-console.mjs            # default localhost:3000
 *         BASE_URL=https://... node scripts/check-console.mjs
 */
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const errors = [];
const networkIssues = [];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 375, height: 812 } });

page.on("console", (msg) => {
  if (msg.type() !== "error") return;
  const text = msg.text();
  if (text.startsWith("Failed to load resource")) networkIssues.push(text);
  else errors.push(text);
});
page.on("pageerror", (err) => errors.push(`[pageerror] ${err.message}`));

// Abaikan font eksternal agar tidak memengaruhi hasil
await page.route("**fonts.googleapis.com/**", (r) =>
  r.fulfill({ contentType: "text/css", body: "" }),
);
await page.route("**fonts.gstatic.com/**", (r) =>
  r.fulfill({ status: 200, body: "" }),
);

await page.goto(BASE, { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(2500); // hydrate + ClientOnly mount + dynamic chunks

// Fase scroll: picu LazyView (chart) & Reveal sampai bawah, perlahan
const height = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < height; y += 400) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await page.waitForTimeout(140);
}
await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
await page.waitForTimeout(1800); // mount chart + animasi
const chartCount = await page.locator("svg.recharts-surface").count();
if (chartCount) console.log(`(chart recharts ter-mount: ${chartCount})`);

// Fase 2: buka sheet menu mobile (memicu SheetClose & footer Sheet)
const burger = page.locator('button[aria-label="Buka menu navigasi"]');
if (await burger.isVisible().catch(() => false)) {
  await burger.click();
  await page.waitForTimeout(1500);
  await page.keyboard.press("Escape").catch(() => {});
  await page.waitForTimeout(400);
} else {
  console.log("(hamburger tidak terlihat — fase sheet dilewati)");
}

// Fase 3: buka dialog konfirmasi unduh (jika ada di halaman ini)
const dialogTrigger = page.locator("button", { hasText: "Proposal PDF" }).first();
if (await dialogTrigger.isVisible().catch(() => false)) {
  await dialogTrigger.click().catch(() => {});
  await page.waitForTimeout(900);
  await page.keyboard.press("Escape").catch(() => {});
  await page.waitForTimeout(400);
}

console.log(`TOTAL_ERRORS=${errors.length}`);
errors.forEach((e, i) => console.log(`--- error ${i + 1} ---\n${e.slice(0, 600)}`));
if (networkIssues.length) console.log(`(resource errors diabaikan: ${networkIssues.length})`);

await browser.close();
process.exit(errors.length ? 1 : 0);
