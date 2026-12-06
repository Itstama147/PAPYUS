import { firefox, webkit } from "playwright";

/** M4 · NFR-12 — Chrome/Edge (chromium) sudah diuji check-console; ini Firefox & WebKit. */
const BASE = process.env.BASE_URL || "http://localhost:3001";
const HALAMAN = ["/", "/teknologi", "/hasil", "/artikel", "/artikel/neraca-massa-400-gram", "/tentang"];
const hasil = [];

for (const [nama, engine] of [
  ["firefox", firefox],
  ["webkit", webkit],
]) {
  const browser = await engine.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  for (const h of HALAMAN) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    let http = 0;
    try {
      const r = await page.goto(BASE + h, { waitUntil: "load", timeout: 20000 });
      http = r?.status() ?? 0;
      await page.waitForTimeout(700);
      // asersi ringkas per halaman
      const h1 = await page.locator("h1").first().isVisible().catch(() => false);
      if (!h1) errors.push("h1 tidak terlihat");
      if (h === "/hasil") {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
        await page.waitForTimeout(900);
      }
    } catch (e) {
      errors.push("[goto] " + e.message);
    }
    const ok = http === 200 && errors.length === 0;
    hasil.push(`${nama} ${h}: ${ok ? "OK" : `GAGAL http=${http} err=${errors.length}`}`);
    if (!ok) errors.slice(0, 2).forEach((e) => console.log("   ⚠", e.slice(0, 160)));
    await page.close();
  }
  await browser.close();
}
hasil.forEach((h) => console.log(h));
const gagal = hasil.filter((h) => h.includes("GAGAL")).length;
console.log(`\nNFR-12: ${hasil.length - gagal}/${hasil.length} lolos (firefox + webkit)`);
process.exit(gagal ? 1 : 0);
