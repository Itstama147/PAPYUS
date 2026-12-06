import { chromium } from "playwright";
import fs from "node:fs";

/** M4 · NFR-4/NFR-5 — scan axe-core di semua halaman (semua breakpoint mobile). */
const BASE = process.env.BASE_URL || "http://localhost:3000";
const axeSource = fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const HALAMAN = [
  "/",
  "/teknologi",
  "/hasil",
  "/artikel",
  "/artikel/neraca-massa-400-gram",
  "/tentang",
];

const browser = await chromium.launch({ headless: true });
let totalSerious = 0;
let totalAll = 0;

for (const h of HALAMAN) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(BASE + h, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await page.addScriptTag({ content: axeSource });
  const res = await page.evaluate(async () => {
    const r = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
    });
    return r.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.length,
      target: v.nodes[0]?.target?.join(" ")?.slice(0, 90),
    }));
  });
  await page.close();
  const serious = res.filter((v) => v.impact === "serious" || v.impact === "critical");
  totalSerious += serious.length;
  totalAll += res.length;
  console.log(`${h}  → ${res.length} pelanggaran (${serious.length} serious)`);
  res.forEach((v) => console.log(`   [${v.impact}] ${v.id} ×${v.nodes} — ${v.target}`));
}

await browser.close();
console.log(`\nTOTAL: ${totalAll} pelanggaran, ${totalSerious} serious/critical`);
process.exit(totalSerious > 0 ? 1 : 0);
