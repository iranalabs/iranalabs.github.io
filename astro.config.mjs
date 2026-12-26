import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import {
  DEFAULT_LOCALE,
  SITE_URL,
  ENGLISH_ONLY_PAGES,
  GA_MEASUREMENT_ID,
  PUBLISHED_LOCALIZED_PAGES,
  REDIRECTS,
  availableLocalesForPage,
  pagePath,
} from "./src/data/site-config.mjs";

// Two scripts must stay inline and blocking to avoid a flash of the wrong theme
// or, on the 404 page, of the wrong reading direction. Astro does not hash
// is:inline scripts, so hash them here for the Content-Security-Policy.
function inlineScriptHash(file) {
  const script = readFileSync(new URL(file, import.meta.url), "utf8")
    .match(/<script is:inline>([\s\S]*?)<\/script>/)?.[1];
  if (!script) throw new Error(`${file} must contain one \`<script is:inline>\` block`);
  return `sha256-${createHash("sha256").update(script).digest("base64")}`;
}
const inlineScriptHashes = [
  "./src/components/ThemeInitializer.astro",
  "./src/pages/404.astro",
].map(inlineScriptHash);

// Google Analytics loads only after a visitor accepts the consent banner, but
// the policy must already allow its script and the hosts it reports to.
const analyticsHosts = GA_MEASUREMENT_ID
  ? ["https://*.google-analytics.com", "https://*.analytics.google.com", "https://www.googletagmanager.com"]
  : [];

const sitemapPages = new Map();
const siteBuildId = process.env.SITE_BUILD_ID || "local";

const siteVersionIntegration = {
  name: "site-version",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      await writeFile(
        new URL("site-version.json", dir),
        `${JSON.stringify({ version: siteBuildId })}\n`,
      );
    },
  },
};

for (const pageId of [...PUBLISHED_LOCALIZED_PAGES, ...ENGLISH_ONLY_PAGES]) {
  for (const { code } of availableLocalesForPage(pageId)) {
    sitemapPages.set(pagePath(pageId, code), pageId);
  }
}

function serializeSitemapItem(item) {
  const pageId = sitemapPages.get(new URL(item.url).pathname);
  if (!pageId) return item;

  const links = availableLocalesForPage(pageId).map(({ code, hreflang }) => ({
    url: new URL(pagePath(pageId, code), SITE_URL).href,
    lang: hreflang,
  }));
  links.push({
    url: new URL(pagePath(pageId, DEFAULT_LOCALE), SITE_URL).href,
    lang: "x-default",
  });
  return { ...item, links };
}

export default defineConfig({
  site: SITE_URL,
  output: "static",
  trailingSlash: "always",
  redirects: REDIRECTS,
  build: {
    format: "directory",
    inlineStylesheets: "always",
  },
  // GitHub Pages cannot send response headers, so the policy is emitted as a
  // <meta> tag with hashes for every inline script and style. frame-ancestors,
  // HSTS, X-Frame-Options and X-Content-Type-Options need real headers.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        ["img-src 'self' data:", ...analyticsHosts].join(" "),
        "frame-src https://www.youtube-nocookie.com",
        ["connect-src 'self'", ...analyticsHosts].join(" "),
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
      ],
      scriptDirective: {
        ...(GA_MEASUREMENT_ID && {
          resources: ["'self'", "https://www.googletagmanager.com"],
        }),
        hashes: inlineScriptHashes,
      },
    },
  },
  vite: {
    // Keep prefixed CSS that these older browsers still need.
    build: { cssTarget: ["chrome111", "edge111", "firefox114", "safari15", "ios15"] },
    define: {
      "import.meta.env.SITE_BUILD_ID": JSON.stringify(siteBuildId),
    },
  },
  integrations: [
    siteVersionIntegration,
    sitemap({
      filter: (page) => page !== `${SITE_URL}/404.html`,
      serialize: serializeSitemapItem,
    }),
  ],
});
