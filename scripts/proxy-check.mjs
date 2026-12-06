import { chromium } from "playwright";
const URL = "https://3000-ijie128ew1vq883d3rigc.e2b.app/";
const errors = [];
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push("[pageerror] " + e.message));
page.on("response", (r) => { if (r.status() >= 400) errors.push(`[HTTP ${r.status()}] ${r.url()}`); });
try {
  await page.goto(URL, { waitUntil: "load", timeout: 30000 });
  await page.waitForTimeout(3500);
  const title = await page.title();
  const hasNavbar = await page.locator('header').first().isVisible().catch(() => false);
  const errOverlay = await page.locator("nextjs-portal, [data-nextjs-dialog]").count().catch(() => 0);
  console.log("title:", title);
  console.log("navbar terlihat:", hasNavbar);
  console.log("overlay error dev:", errOverlay);
} catch (e) {
  errors.push("[goto] " + e.message);
}
console.log("TOTAL_ERRORS=" + errors.length);
errors.slice(0, 6).forEach((e, i) => console.log(`--- ${i+1} ---`, e.slice(0, 300)));
await browser.close();
process.exit(errors.length ? 1 : 0);
