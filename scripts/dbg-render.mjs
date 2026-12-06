import { chromium } from "playwright";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const info = await page.evaluate(() => ({
  bodyText: document.body.innerText.replace(/\s+/g, " ").length,
  h1: document.querySelector("h1")?.innerText.slice(0, 50) || null,
  sections: document.querySelectorAll("section").length,
  headerVisible: !!document.querySelector("header")?.getBoundingClientRect().height,
  footerVisible: !!document.querySelector("footer")?.getBoundingClientRect().height,
  bg: getComputedStyle(document.body).backgroundColor,
  font: getComputedStyle(document.body).fontFamily.slice(0, 40),
}));
console.log(JSON.stringify(info, null, 2));
console.log("console error:", errors.length);
await browser.close();
