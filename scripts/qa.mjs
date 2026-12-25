/**
 * Automated Visual, Responsive, Multilingual & Link QA for AHUJA SPEAKERS.
 * Run against a running production server (`npx next start -p 3105`):
 *   node scripts/qa.mjs
 */
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const URL = process.env.QA_URL || "http://localhost:3105";
const OUT_DIR = "/tmp/ahuja-speakers-qa";
fs.mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: "desktop-1440", width: 1440, height: 900, mobile: false },
  { name: "tablet-768", width: 768, height: 1024, mobile: true },
  { name: "iphone-390", width: 390, height: 844, mobile: true },
  { name: "android-360", width: 360, height: 800, mobile: true },
];

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

async function main() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox"],
  });

  const errors = [];
  const summary = [];

  try {
    for (const vp of VIEWPORTS) {
      const page = await browser.newPage();
      await page.setViewport({
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        isMobile: vp.mobile,
        hasTouch: vp.mobile,
      });

      const pageErrors = [];
      page.on("pageerror", (err) => pageErrors.push(`pageerror: ${err.message}`));
      page.on("console", (msg) => {
        if (msg.type() === "error") {
          const text = msg.text();
          // Ignore maps iframe third-party network noise if offline
          if (!text.includes("maps.google") && !text.includes("ERR_BLOCKED_BY")) {
            pageErrors.push(`console.error: ${text}`);
          }
        }
      });

      await page.goto(URL, { waitUntil: "networkidle2", timeout: 30000 });
      await new Promise((r) => setTimeout(r, 700));

      // Scroll through page first so lazy-loaded Next.js images & reveals complete
      const totalHeight = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y <= totalHeight; y += Math.max(380, vp.height - 150)) {
        await page.evaluate((pos) => window.scrollTo(0, pos), y);
        await new Promise((r) => setTimeout(r, 280));
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await new Promise((r) => setTimeout(r, 800));

      // Reset to English in case previous viewport persisted Marathi in shared storage
      await page.click('header button[aria-label="English"]');
      await new Promise((r) => setTimeout(r, 500));

      // Check English overflow, broken images (after full scroll!), links, nav targets
      const auditEn = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const imgs = Array.from(document.querySelectorAll("img")).filter(
          (img) => img.offsetParent !== null
        );
        const brokenImgs = imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));

        const anchors = Array.from(document.querySelectorAll('a[href^="#"]'));
        const missingTargets = anchors
          .map((a) => a.getAttribute("href"))
          .filter((href) => href && href.length > 1 && !document.querySelector(href));

        const waLinks = Array.from(document.querySelectorAll('a[href*="wa.me"]')).map((a) =>
          a.getAttribute("href")
        );
        const invalidWa = waLinks.filter((h) => !h.startsWith("https://wa.me/919890812880"));

        const telLinks = Array.from(document.querySelectorAll('a[href^="tel:"]')).map((a) =>
          a.getAttribute("href")
        );
        const invalidTel = telLinks.filter((h) => h !== "tel:+919890812880");

        const jsonLd = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).length;

        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflow,
          imgCount: imgs.length,
          brokenImgs,
          missingTargets,
          waCount: waLinks.length,
          invalidWa,
          telCount: telLinks.length,
          invalidTel,
          jsonLd,
          lang: document.documentElement.lang,
        };
      });

      // Take hero screenshot and full-page screenshot (EN)
      await page.screenshot({ path: path.join(OUT_DIR, `${vp.name}-en-hero.png`) });
      if (vp.name === "desktop-1440" || vp.name === "iphone-390") {
        await page.screenshot({
          path: path.join(OUT_DIR, `${vp.name}-en-full.png`),
          fullPage: true,
        });
      }

      // Switch to Hindi & verify
      await page.click('header button[aria-label="Hindi"]');
      await new Promise((r) => setTimeout(r, 850));
      const auditHi = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        h1: document.querySelector("h1")?.textContent?.trim(),
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      if (vp.name === "desktop-1440" || vp.name === "android-360") {
        await page.screenshot({ path: path.join(OUT_DIR, `${vp.name}-hi-hero.png`) });
      }

      // Switch to Marathi & verify + test reload persistence
      await page.click('header button[aria-label="Marathi"]');
      await new Promise((r) => setTimeout(r, 500));
      const auditMr = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        h1: document.querySelector("h1")?.textContent?.trim(),
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      if (vp.name === "desktop-1440" || vp.name === "iphone-390") {
        await page.screenshot({ path: path.join(OUT_DIR, `${vp.name}-mr-hero.png`) });
      }

      // Verify language persistence across reload on desktop
      let persistedLang = null;
      if (vp.name === "desktop-1440") {
        await page.reload({ waitUntil: "networkidle2" });
        await new Promise((r) => setTimeout(r, 400));
        persistedLang = await page.evaluate(() => document.documentElement.lang);

        // Switch back to EN and test /book page end-to-end
        await page.click('header button[aria-label="English"]');
        await new Promise((r) => setTimeout(r, 300));
        await page.goto(`${URL}/book`, { waitUntil: "networkidle2", timeout: 30000 });
        await new Promise((r) => setTimeout(r, 500));
        await page.screenshot({ path: path.join(OUT_DIR, `${vp.name}-book-en.png`), fullPage: true });

        // Fill & submit booking form to verify reference + Dad's WhatsApp link
        await page.type("#customer-name", "Rahul DJ Sound");
        await page.type("#customer-phone", "9876543210");
        await page.click('button[type="submit"]');
        await new Promise((r) => setTimeout(r, 500));
        const bookingAudit = await page.evaluate(() => {
          const waBtn = document.querySelector('a[href*="wa.me/919890812880"]');
          const refText = document.body.innerText.match(/AHJ-\d{4}-\d{4}/)?.[0] || null;
          return {
            refText,
            hasDadWhatsapp: Boolean(waBtn),
            overflow: document.documentElement.scrollWidth > window.innerWidth,
          };
        });
        console.log("Booking flow audit:", JSON.stringify(bookingAudit));
        if (!bookingAudit.refText || !bookingAudit.hasDadWhatsapp || bookingAudit.overflow) {
          errors.push({ viewport: vp.name, bookingAudit });
        }
        await page.screenshot({ path: path.join(OUT_DIR, `${vp.name}-book-confirmed.png`), fullPage: true });
      }

      summary.push({
        viewport: vp.name,
        auditEn,
        auditHi,
        auditMr,
        persistedLang,
        pageErrors,
      });

      if (
        auditEn.overflow ||
        auditHi.overflow ||
        auditMr.overflow ||
        auditEn.brokenImgs.length > 0 ||
        auditEn.missingTargets.length > 0 ||
        auditEn.invalidWa.length > 0 ||
        auditEn.invalidTel.length > 0 ||
        pageErrors.length > 0
      ) {
        errors.push({ viewport: vp.name, auditEn, auditHi, auditMr, pageErrors });
      }

      await page.close();
    }
  } finally {
    await browser.close();
  }

  console.log(JSON.stringify(summary, null, 2));
  if (errors.length > 0) {
    console.error("\nQA FAILURES DETECTED:", JSON.stringify(errors, null, 2));
    process.exit(1);
  }
  console.log("\nALL QA CHECKS PASSED! Screenshots saved to:", OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
