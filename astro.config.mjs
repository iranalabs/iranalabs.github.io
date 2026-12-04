import { writeFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import {
  DEFAULT_LOCALE,
  SITE_URL,
  ENGLISH_ONLY_PAGES,
  PUBLISHED_LOCALIZED_PAGES,
  availableLocalesForPage,
  pagePath,
} from "./src/data/site-config.mjs";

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
  build: {
    format: "directory",
    inlineStylesheets: "always",
  },
  vite: {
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
