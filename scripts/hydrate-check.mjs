/** Cek hydration: muat halaman 2× (dingin + hangat), kumpulkan semua pesan. */
import { chromium } from "playwright";
const url = process.env.BASE_URL || "http://localhost:3000/";
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext();
const all = [];
for (const pass of ["dingin", "hangat"]) {
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning")
      all.push(`[${pass}][${m.type()}] ${m.text().slice(0, 400)}`);
  });
  page.on("pageerror", (e) => all.push(`[${pass}][pageerror] ${e.message.slice(0, 400)}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  if (pass === "hangat") await page.reload({ waitUntil: "networkidle" });
  await page.close();
}
const hydration = all.filter((t) => /hydrat|didn't match|server rendered/i.test(t));
console.log("pesan error/warning total:", all.length);
all.slice(0, 8).forEach((t, i) => console.log(`  ${i + 1}.`, t.replace(/\n/g, " ").slice(0, 300)));
console.log("HYDRATION_ERRORS=" + hydration.length);
await browser.close();
process.exit(hydration.length ? 1 : 0);
