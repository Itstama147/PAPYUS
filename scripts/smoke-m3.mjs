import { chromium } from "playwright";

/** Smoke M3 — Artikel (list/filter/detail/SEO) & Tentang (FR-A*, FR-X*). */
const BASE = process.env.BASE_URL || "http://localhost:3000";
let pass = 0;
let fail = 0;
const ok = (c, label) => {
  if (c) {
    pass++;
    console.log(`✅ ${label}`);
  } else {
    fail++;
    console.log(`❌ ${label}`);
  }
};

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

// ---------- /artikel ----------
await page.goto(`${BASE}/artikel`, { waitUntil: "networkidle" });
ok((await page.locator("h1").first().textContent())?.includes("Wawasan & Catatan Riset"), "FR-A1 hero tipografi");
const cards = page.locator("ul li a[href^='/artikel/']");
ok((await cards.count()) === 3, `FR-A3 grid 3 kartu (dapat ${await cards.count()})`);
await page.getByRole("button", { name: "Laboratorium", exact: true }).click();
await page.waitForTimeout(250);
ok((await cards.count()) === 1, "FR-A2 filter Laboratorium → 1 kartu");
await page.getByRole("button", { name: "Semua", exact: true }).click();
await page.waitForTimeout(250);
ok((await cards.count()) === 3, "FR-A2 kembali Semua → 3 kartu");

// ---------- detail ----------
await page.goto(`${BASE}/artikel/neraca-massa-400-gram`, { waitUntil: "networkidle" });
const h1d = (await page.locator("h1").first().textContent()) ?? "";
ok(h1d.includes("400 Gram Masuk"), "detail: judul");
ok((await page.getByText("PAPYUS Team").count()) > 0, "detail: meta penulis");
ok((await page.getByText("Daftar Rujukan").count()) > 0, "detail: daftar rujukan APA");
ok((await page.locator("table").count()) >= 1, "detail: tabel data");
ok((await page.locator('script[type="application/ld+json"]').count()) >= 1, "detail: JSON-LD Article");
const metaDesc = await page.locator('meta[name="description"]').getAttribute("content");
ok(!!metaDesc && metaDesc.length > 40, "FR-A7 meta description dari frontmatter");
ok((await page.locator('link[rel="canonical"], meta[property="og:title"]').count()) >= 1, "FR-A7 OG terpasang");
await Promise.all([
  page.waitForURL((u) => u.pathname === "/artikel", { timeout: 5000 }),
  page.getByRole("link", { name: /Kembali ke Artikel/ }).first().click(),
]);
ok(page.url().endsWith("/artikel"), "FR-A5 tombol ← Kembali");

// ---------- /tentang ----------
await page.goto(`${BASE}/tentang`, { waitUntil: "networkidle" });
const html = await page.content();
ok(html.includes("Brian Yuliarto"), "FR-X1 cerita momen Menteri");
ok(html.includes("Inovasi tidak menunggu laboratorium mahal"), "FR-X1 pull-quote");
const timCards = page.locator("section li[tabindex]");
ok((await timCards.count()) === 4, `FR-X2 4 kartu anggota (dapat ${await timCards.count()})`);
ok(html.includes("Muhammad Arif Harahap, S.T."), "FR-X2 kartu pembimbing");
ok(html.includes("SMAN 28 Jakarta") && html.includes("Jakarta Selatan"), "FR-X3 institusi");
ok(html.includes("Engineering Innovation for Sustainable Livestock Production"), "FR-X3 tema lomba");
ok(html.includes("IIUM Robotic Competition 2025"), "FR-X3 riwayat");
// Catatan: Button render=<Link> → Base UI memberi role="button" (bukan "link")
ok(
  (await page.locator('a[href="/teknologi"]', { hasText: "Jelajahi Teknologi" }).count()) === 1,
  "FR-X4 CTA teknologi",
);
ok(
  (await page.locator('a[href$="proposal.pdf"]', { hasText: "Unduh Proposal" }).count()) >= 1,
  "FR-X4 CTA unduh",
);

// ---------- SEO dasar ----------
const sm = await page.request.get(`${BASE}/sitemap.xml`);
ok(sm.ok(), `sitemap.xml ${sm.status()}`);
const smText = sm.ok() ? await sm.text() : "";
ok(smText.includes("/artikel/bioassay-72-48-jam"), "sitemap memuat slug artikel");
const rb = await page.request.get(`${BASE}/robots.txt`);
ok(rb.ok(), `robots.txt ${rb.status()}`);

ok(errors.length === 0, `tanpa pageerror (dapat ${errors.length})`);

await browser.close();
console.log(`\nM3 SMOKE: ${pass}/${pass + fail} lulus`);
process.exit(fail ? 1 : 0);
