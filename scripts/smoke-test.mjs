// Opens the built site in Chrome and checks the scripts that affect every
// visitor: cookie consent, the theme switch, the language menu, the 404 page and
// the redirect pages. Run `npm run build` first, then `npm run test:browser`.
// Set CHROME_PATH if Chrome is not in its usual place.
import assert from "node:assert/strict";
import { preview } from "astro";
import { chromium } from "playwright-core";
import { GA_MEASUREMENT_ID, REDIRECTS } from "../src/data/site-config.mjs";

const server = await preview({ root: new URL("..", import.meta.url).pathname, logLevel: "error" });
const base = `http://localhost:${server.port}`;
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
);
const failures = [];

// Each check gets its own visitor. Requests to other hosts are recorded and
// blocked, so no check depends on or reaches Google.
async function check(name, run) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const external = [];
  await context.route(
    (url) => url.origin !== base,
    (route) => {
      external.push(route.request().url());
      return route.abort();
    },
  );
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    await run(page, external);
    assert.deepEqual(errors, [], "the page reported script errors");
    console.log(`ok      ${name}`);
  } catch (error) {
    failures.push(name);
    console.error(`FAILED  ${name}\n${error.message}`);
  } finally {
    await context.close();
  }
}

const banner = "[data-analytics-consent]";
const choose = (page, choice) => page.click(`[data-consent-choice="${choice}"]`);
const googleRequests = (external) => external.filter((url) => url.includes("google"));

if (GA_MEASUREMENT_ID) {
  await check("nothing is sent to Google before a choice or after declining", async (page, external) => {
    await page.goto(`${base}/`);
    assert.ok(await page.isVisible(banner), "the banner should ask on a first visit");
    await choose(page, "denied");
    assert.ok(await page.isHidden(banner), "the banner should close");
    await page.goto(`${base}/apps/`, { waitUntil: "networkidle" });
    assert.ok(await page.isHidden(banner), "the choice should be remembered");
    assert.deepEqual(googleRequests(external), []);
  });

  await check("analytics loads only after accepting", async (page, external) => {
    await page.goto(`${base}/`, { waitUntil: "networkidle" });
    assert.deepEqual(googleRequests(external), []);
    const request = page.waitForRequest((sent) => sent.url().includes("googletagmanager.com"));
    await choose(page, "granted");
    await request;
  });
}

await check("the theme switch changes the page and is remembered", async (page) => {
  await page.goto(`${base}/`);
  const background = () => page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);
  const before = await background();
  await page.click("[data-theme-toggle]");
  const after = await background();
  assert.notEqual(after, before);
  await page.reload();
  assert.equal(await background(), after);
});

await check("the language menu opens the same page in another language", async (page) => {
  await page.goto(`${base}/apps/irana-cams/`);
  await page.click("[data-language-summary]");
  await page.click('[data-language-option="ar"]');
  await page.waitForURL(`${base}/ar/apps/irana-cams/`);
  assert.equal(await page.getAttribute("html", "dir"), "rtl");
});

await check("an unknown address shows the not found page in its language", async (page) => {
  const response = await page.goto(`${base}/de/no-such-page/`);
  assert.equal(response.status(), 404);
  await page.waitForSelector('html[lang="de"]');
});

await check("old addresses lead to the current page", async (page) => {
  const [from, to] = Object.entries(REDIRECTS)[0];
  await page.goto(`${base}${from}`);
  await page.waitForURL(`${base}${to}`);
});

await browser.close();
await server.stop();
if (failures.length > 0) {
  console.error(`\n${failures.length} browser check(s) failed.`);
  process.exitCode = 1;
}
