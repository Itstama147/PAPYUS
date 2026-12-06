import { chromium } from "playwright";

/** Uji animasi: hover angkat, chevron putar, panel hotspot, sheet, dialog — + reduced-motion. */
const BASE = process.env.BASE_URL || "http://localhost:3000";
let pass = 0;
let fail = 0;
const ok = (c, l) => {
  console.log(`${c ? "✅" : "❌"} ${l}`);
  c ? pass++ : fail++;
};

const browser = await chromium.launch({ headless: true });

// ---------- HOVER: tombol CTA terangkat ----------
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const cta = page.getByRole("link", { name: "Lihat Cara Kerja" });
  const before = await cta.evaluate((el) => getComputedStyle(el).translate);
  await cta.hover();
  await page.waitForTimeout(400);
  const after = await cta.evaluate((el) => getComputedStyle(el).translate);
  ok(before !== after && after !== "none", `hover CTA terangkat (translate: ${before} → ${after})`);

  await page.close();
  // logo hover (halaman segar — tanpa interaksi sebelumnya)
  const p2 = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await p2.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await p2.waitForTimeout(300);
  const logo = p2.locator('header a[href="/"]').first();
  const lb = await logo.evaluate((el) => getComputedStyle(el).scale);
  await logo.hover();
  // tunggu hingga transform benar-benar naik (maks 1,5 dtk)
  const la = await p2
    .waitForFunction(
      () => {
        const v = getComputedStyle(document.querySelector('header a[href="/"]')).scale;
        const n = v === "none" ? 1 : parseFloat(v) || 1;
        return n > 1 ? v : false;
      },
      null,
      { timeout: 1500 },
    )
    .then((h) => h.jsonValue())
    .catch(async () => logo.evaluate((el) => `GAGAL(hover=${el.matches(":hover")}, scale=${getComputedStyle(el).scale})`));
  const num = (v) => (v === "none" ? 1 : parseFloat(v) || 1);
  ok(typeof la === "string" && la.startsWith("GAGAL") === false && num(la) > 1, `hover logo membesar (scale: ${lb} → ${la})`);
  await p2.close();
}

// ---------- ACCORDION: chevron berputar saat buka ----------
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}/teknologi`, { waitUntil: "networkidle" });
  const trigger = page.locator('#tahap-1 [id^="radix"], button, [data-slot="accordion-trigger"]').first();
  const trig = page.locator('[data-slot="accordion-trigger"]').first();
  await trig.scrollIntoViewIfNeeded();
  // normalkan: pastikan tertutup dulu
  if ((await trig.getAttribute("aria-expanded")) === "true") {
    await trig.click();
    await page.waitForTimeout(400);
  }
  const rot = () => trig.locator("svg").evaluate((el) => getComputedStyle(el).rotate);
  const deg = (v) => (v === "none" ? 0 : parseFloat(v) || 0);
  const closedRot = await rot();
  await trig.click();
  await page.waitForTimeout(450);
  const openRot = await rot();
  ok(deg(openRot) > 170 && deg(closedRot) < 5, `chevron berputar 0°→180° saat dibuka (${closedRot} → ${openRot})`);
  await trig.click();
  await page.waitForTimeout(450);
  const backRot = await rot();
  ok(deg(backRot) < 5, `chevron kembali 180°→0° saat ditutup (${backRot})`);
  await page.close();
}

// ---------- HOTSPOT: klik komponen → panel detail beranimasi masuk ----------
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}/teknologi`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Lihat detail komponen Kondensor" }).click();
  await page.waitForTimeout(350);
  const anim = await page
    .locator("[data-unit-panel]")
    .evaluate((el) => getComputedStyle(el).animationName);
  const judul = await page.getByText("Kondensor Spiral Tertutup").isVisible();
  ok(anim && anim !== "none" && judul, `panel detail hotspot animasi masuk (animation: ${anim})`);
  await page.close();
}

// ---------- SHED MOBILE: buka/tutup ada transisi ----------
{
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const menu = page.locator('[data-slot="sheet-trigger"], button[aria-haspopup], button').filter({ has: page.locator("svg") }).first();
  const menuBtn = page.getByRole("button").filter({ hasText: "" });
  // tombol hamburger: tombol pertama di header kanan
  const burger = page.locator("header button").first();
  await burger.click();
  await page.waitForTimeout(500);
  const panel = page.locator('[data-slot="sheet-content"]');
  ok((await panel.count()) > 0, "sheet mobile terbuka");
  const tr = await panel.evaluate((el) => getComputedStyle(el).transitionProperty);
  ok(tr && tr !== "none" && tr.includes("transform") || tr.includes("all"), `sheet punya transisi (${tr.slice(0, 50)})`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  ok((await page.locator('[data-slot="sheet-content"]').count()) === 0, "sheet tertutup (animasi keluar → unmount)");
  await page.close();
}

// ---------- DIALOG: zoom masuk/keluar ----------
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}/hasil`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Proposal PDF/ }).first().click();
  await page.waitForTimeout(450);
  const dlg = page.locator('[role="dialog"]');
  ok((await dlg.count()) > 0, "dialog terbuka");
  const anim = await dlg.evaluate((el) => getComputedStyle(el).animationName);
  ok(anim && anim.includes("enter"), `dialog animasi zoom/fade masuk (${anim})`);
  await page.getByRole("button", { name: "Batal" }).click();
  await page.waitForTimeout(500);
  ok((await page.locator('[role="dialog"]').count()) === 0, "dialog tertutup (animasi keluar)");
  await page.close();
}

// ---------- REDUCED-MOTION: semua tetap berfungsi ----------
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/teknologi`, { waitUntil: "networkidle" });
  const trig = page.locator('[data-slot="accordion-trigger"]').first();
  await trig.scrollIntoViewIfNeeded();
  if ((await trig.getAttribute("aria-expanded")) !== "true") {
    await trig.click();
    await page.waitForTimeout(300);
  }
  const state = await trig.getAttribute("aria-expanded");
  const contentH = await page
    .locator('[data-slot="accordion-content"]')
    .first()
    .evaluate((el) => el.getBoundingClientRect().height)
    .catch(() => -1);
  const dur = await trig.locator("svg").evaluate((el) => getComputedStyle(el).transitionDuration);
  ok(state === "true" && contentH > 30, `reduced-motion: accordion terbuka penuh (tinggi ${Math.round(contentH)}px)`);
  ok(dur.startsWith("0") || parseFloat(dur) < 0.05, `reduced-motion: transisi instan (${dur})`);
  await ctx.close();
}

await browser.close();
console.log(`\nMOTION TEST: ${pass}/${pass + fail} lulus`);
process.exit(fail ? 1 : 0);
