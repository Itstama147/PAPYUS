import { chromium } from "playwright";

/** M4 · NFR-7 — uji overflow horizontal di 375/390/768/1024/1440 px, semua halaman. */
const BASE = process.env.BASE_URL || "http://localhost:3000";
const LEBAR = [375, 390, 768, 1024, 1440];
const HALAMAN = ["/", "/teknologi", "/hasil", "/artikel", "/artikel/bioassay-72-48-jam", "/tentang"];

const browser = await chromium.launch({ headless: true });
let fails = 0;
let checks = 0;

for (const w of LEBAR) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  for (const h of HALAMAN) {
    const page = await ctx.newPage();
    await page.goto(BASE + h, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const r = await page.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      culprit: (() => {
        if (document.documentElement.scrollWidth <= window.innerWidth) return null;
        const all = [...document.querySelectorAll("*")];
        const bad = all.find(
          (el) => el.getBoundingClientRect().right > window.innerWidth + 1,
        );
        return bad ? bad.tagName + "." + String(bad.className).slice(0, 60) : "?";
      })(),
    }));
    checks++;
    if (r.scrollW > r.innerW + 1) {
      fails++;
      console.log(`❌ ${w}px ${h} — scrollW=${r.scrollW} > ${r.innerW} · ${r.culprit}`);
    }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(`${checks - fails}/${checks} lolos overflow (LEBAR × HALAMAN)`);
process.exit(fails ? 1 : 0);
