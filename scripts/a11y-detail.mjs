import { chromium } from "playwright";
import fs from "node:fs";
const BASE = "http://localhost:3000";
const axeSource = fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const browser = await chromium.launch({ headless: true });
for (const h of ["/teknologi", "/hasil"]) {
  const page = await browser.newPage();
  await page.goto(BASE + h, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.addScriptTag({ content: axeSource });
  const res = await page.evaluate(async (rules) => {
    const r = await window.axe.run(document, { runOnly: { type: "rule", values: rules } });
    return r.violations.map(v => ({ id: v.id, nodes: v.nodes.slice(0, 8).map(n => ({
      t: n.target.join(" ").slice(0, 100),
      f: (n.failureSummary || "").replace(/\n/g, " | ").slice(0, 500),
      html: n.html.slice(0, 140),
    }))}));
  }, ["color-contrast", "label-content-name-mismatch", "list", "listitem", "scrollable-region-focusable"]).catch(e => [{id:"ERR", nodes:[{t:"", f:e.message, html:""}]}]);
  console.log("\n===== " + h + " =====");
  for (const v of res) {
    console.log("--- " + v.id);
    for (const n of v.nodes) console.log("  * " + n.t + "\n    " + n.f + "\n    " + n.html);
  }
  await page.close();
}
await browser.close();
