import { chromium } from "playwright";
const B = "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
let pass = 0, fail = 0;
const ok = (c, l) => { console.log((c ? "✅ " : "❌ ") + l); c ? pass++ : fail++; };

// 1. DIALOG: fade-out bertahap saat ditutup (pengganti blok Tabs — tabs kini foto hotspot)
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(B + "/hasil", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Proposal PDF/ }).first().click();
  await page.waitForTimeout(450);
  const res = await page.evaluate(async () => {
    if (!document.querySelector('[role="dialog"]')) return { err: "dialog tak terbuka" };
    [...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "Batal")?.click();
    const samples = [];
    const t0 = performance.now();
    for (let i = 0; i < 8; i++) {
      const el = document.querySelector('[role="dialog"]');
      samples.push({
        t: Math.round(performance.now() - t0),
        ada: !!el,
        op: el ? Number(getComputedStyle(el).opacity).toFixed(2) : "-",
      });
      await new Promise((r) => setTimeout(r, 50));
    }
    return { samples };
  });
  if (res.err) {
    ok(false, "dialog: " + res.err);
  } else {
    const mid = res.samples.find((x) => x.ada && Number(x.op) < 0.9);
    const gone = !res.samples[res.samples.length - 1].ada;
    const seq = res.samples.map((x) => (x.ada ? x.op : "x")).join(" ");
    ok(mid && gone, `dialog fade-out bertahap → unmount · ${seq}`);
  }
  await page.close();
}

// 2. TOOLTIP: keluar = fade + turun (sample titik tengah)
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(B + "/teknologi", { waitUntil: "networkidle" });
  const node = page.locator('g[role="img"][tabindex="0"]').first();
  await node.scrollIntoViewIfNeeded();
  const box = await node.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(350);
  const read = () => page.evaluate(() => {
    const g = document.querySelector('g[role="img"][tabindex="0"]');
    const tip = g && [...g.children].find(c => c.tagName === "g" && c.getAttribute("aria-hidden") !== null);
    if (!tip) return null;
    const s = getComputedStyle(tip);
    return { op: Number(s.opacity).toFixed(2), tr: s.translate };
  });
  const tipIn = await read();
  await page.mouse.move(8, 8);
  await page.waitForTimeout(70);
  const mid = await read();
  await page.waitForTimeout(260);
  const out = await read();
  ok(Number(tipIn.op) >= 0.99, `tooltip hover-in tampil penuh (op=${tipIn.op})`);
  ok(mid && Number(mid.op) > 0.05 && Number(mid.op) < 0.95, `tooltip MENENGAH saat ditutup (op=${mid?.op} @70ms) → animasi keluar jalan`);
  ok(out && Number(out.op) === 0, `tooltip sepenuhnya tertutup (op=${out.op})`);
  ok(mid && mid.tr !== tipIn.tr, `tooltip bergeser saat keluar (${tipIn.tr.slice(0, 26)} → ${mid.tr.slice(0, 26)})`);
  await page.close();
}

// 3. Chip kartu tim (regresi): tetap fade-out
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(B + "/tentang", { waitUntil: "networkidle" });
  const card = page.locator("li[tabindex]").first();
  await card.hover();
  await page.waitForTimeout(380);
  const chip = card.locator("span.pointer-events-none");
  await page.mouse.move(8, 8);
  await page.waitForTimeout(90);
  const mid = Number(await chip.evaluate(el => getComputedStyle(el).opacity));
  await page.waitForTimeout(260);
  const end = Number(await chip.evaluate(el => getComputedStyle(el).opacity));
  ok(mid > 0.02 && mid < 0.95, `chip peran fade-out di tengah jalan (op=${mid.toFixed(2)})`);
  ok(end === 0, `chip peran tertutup penuh (op=${end})`);
  await page.close();
}

// 4. Accordion & dialog: regresi exit
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(B + "/teknologi", { waitUntil: "networkidle" });
  const trig = page.locator('[data-slot="accordion-trigger"]').first();
  await trig.scrollIntoViewIfNeeded();
  if ((await trig.getAttribute("aria-expanded")) !== "true") { await trig.click(); await page.waitForTimeout(320); }
  const mid = await page.evaluate(async () => {
    const c = document.querySelector('[data-slot="accordion-content"]');
    const h0 = c ? c.getBoundingClientRect().height : 0;
    document.querySelector('[data-slot="accordion-trigger"]').click();
    await new Promise(r => setTimeout(r, 90));
    const c2 = document.querySelector('[data-slot="accordion-content"]');
    return { h0, h1: c2 ? c2.getBoundingClientRect().height : -1, anim: c2 ? getComputedStyle(c2).animationName : "-" };
  });
  ok(mid.anim.includes("accordion-up") && mid.h1 < mid.h0 && mid.h1 >= 0, `accordion menutup bertahap (${Math.round(mid.h0)}→${Math.round(mid.h1)}px, ${mid.anim})`);
  await page.close();
}
await browser.close();
console.log(`\nEXIT-VERIFY: ${pass}/${pass + fail} lulus`);
process.exit(fail ? 1 : 0);
