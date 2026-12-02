import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_LOCALE,
  ENGLISH_ONLY_PAGES,
  LOCALES,
  PAGE_IDS,
  PUBLISHED_LOCALIZED_PAGES,
  SITE_URL,
  availableLocalesForPage,
  pageAlternates,
  pagePath,
} from "../src/data/site-config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const legacySite = path.join(root, "site");
const errors = [];
const siteOrigin = new URL(SITE_URL).origin;
const pageFiles = new Map();

if (!existsSync(dist) || !statSync(dist).isDirectory()) {
  throw new Error("Missing dist/ output. Run `npm run build` first.");
}

function listFiles(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
  });
}

function decodeEntities(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&#x27;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function getAttribute(tag, name) {
  const expression = new RegExp(
    `(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i",
  );
  const match = tag.match(expression);
  return match ? decodeEntities(match[1] ?? match[2] ?? match[3] ?? "") : null;
}

function routeForHtml(file) {
  const relative = path.relative(dist, file).split(path.sep).join("/");
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) return `/${relative.slice(0, -"index.html".length)}`;
  return `/${relative}`;
}

function fileForUrlPath(urlPath) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  const relative = decodedPath.replace(/^\/+/, "");
  if (!relative) return path.join(dist, "index.html");
  const direct = path.resolve(dist, relative);
  if (direct !== dist && !direct.startsWith(`${dist}${path.sep}`)) return null;

  if (decodedPath.endsWith("/")) return path.join(direct, "index.html");
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  return path.join(direct, "index.html");
}

function expectedPageFile(pageId, locale) {
  return fileForUrlPath(pagePath(pageId, locale));
}

function parseLinkTags(html) {
  return [...html.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => ({
    rel: getAttribute(tag, "rel")?.toLowerCase() ?? "",
    hreflang: getAttribute(tag, "hreflang"),
    href: getAttribute(tag, "href"),
  }));
}

function resolveSiteUrl(value, currentRoute) {
  let url;
  try {
    url = new URL(value, new URL(currentRoute, SITE_URL));
  } catch {
    return null;
  }
  if (!["http:", "https:"].includes(url.protocol) || url.origin !== siteOrigin) return null;
  return url;
}

function sitemapUrlEntries(xml) {
  const entries = [];
  for (const [, body] of xml.matchAll(/<url>([\s\S]*?)<\/url>/gi)) {
    const loc = body.match(/<loc>([\s\S]*?)<\/loc>/i)?.[1];
    if (!loc) continue;
    const alternates = [];
    for (const [tag] of body.matchAll(/<xhtml:link\b[^>]*\/?>/gi)) {
      alternates.push({
        hreflang: getAttribute(tag, "hreflang"),
        href: getAttribute(tag, "href"),
      });
    }
    entries.push({ loc: decodeEntities(loc.trim()), alternates });
  }
  return entries;
}

const htmlFiles = listFiles(dist).filter((file) => file.endsWith(".html"));
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  pageFiles.set(routeForHtml(file), { file, html });
}

for (const pageId of PAGE_IDS) {
  const available = availableLocalesForPage(pageId);
  for (const { code: locale } of available) {
    const route = pagePath(pageId, locale);
    const file = expectedPageFile(pageId, locale);
    if (!file || !existsSync(file)) {
      errors.push(`Missing generated page: ${route}`);
      continue;
    }

    const html = readFileSync(file, "utf8");
    const lang = html.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1];
    if (lang !== locale) errors.push(`${route}: html lang is ${lang ?? "missing"}, expected ${locale}`);

    const expectedCanonical = new URL(route, SITE_URL).href;
    const links = parseLinkTags(html);
    const canonical = links.find(({ rel }) => rel === "canonical")?.href;
    if (canonical !== expectedCanonical) {
      errors.push(`${route}: canonical is ${canonical ?? "missing"}, expected ${expectedCanonical}`);
    }

    const actualAlternates = new Map(
      links.filter(({ rel, hreflang }) => rel === "alternate" && hreflang)
        .map(({ hreflang, href }) => [hreflang, href]),
    );
    const expectedAlternates = pageAlternates(pageId, SITE_URL);
    for (const { hreflang, href } of expectedAlternates) {
      if (actualAlternates.get(hreflang) !== href) {
        errors.push(`${route}: alternate ${hreflang} is missing or incorrect`);
      }
    }
    for (const hreflang of actualAlternates.keys()) {
      if (!expectedAlternates.some((alternate) => alternate.hreflang === hreflang)) {
        errors.push(`${route}: unexpected alternate language ${hreflang}`);
      }
    }

    for (const { hreflang, href } of expectedAlternates) {
      if (hreflang === "x-default") continue;
      const target = pageFiles.get(new URL(href).pathname);
      if (!target) {
        errors.push(`${route}: alternate target does not exist: ${href}`);
        continue;
      }
      const targetAlternates = parseLinkTags(target.html)
        .filter(({ rel, hreflang: targetLanguage }) => rel === "alternate" && targetLanguage);
      if (!targetAlternates.some(({ hreflang: targetLanguage, href: targetHref }) =>
        targetLanguage === locale && targetHref === expectedCanonical
      )) {
        errors.push(`${route}: alternate ${hreflang} does not link back to ${expectedCanonical}`);
      }
    }
  }
}

for (const locale of LOCALES.filter(({ code }) => code !== DEFAULT_LOCALE)) {
  for (const pageId of ENGLISH_ONLY_PAGES) {
    const unpublishedRoute = `/${locale.code}${pagePath(pageId, DEFAULT_LOCALE)}`;
    const file = fileForUrlPath(unpublishedRoute);
    if (file && existsSync(file)) errors.push(`Unreviewed localized legal page was published: ${unpublishedRoute}`);
  }
  for (const suffix of ["", "privacy/", "support/"]) {
    const legacyRoute = `/apps/irana-cams/${locale.code}/${suffix}`;
    const file = fileForUrlPath(legacyRoute);
    if (file && existsSync(file)) errors.push(`Unpublished legacy route was generated: ${legacyRoute}`);
  }
}

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const currentRoute = routeForHtml(file);
  const tags = [...html.matchAll(/<(?:a|link|img|script|source|iframe|video|audio|form)\b[^>]*>/gi)];
  for (const [fullTag] of tags) {
    for (const attribute of ["href", "src", "action", "poster"]) {
      const value = getAttribute(fullTag, attribute);
      if (!value || value.startsWith("#")) {
        if (attribute === "href" && value?.startsWith("#")) {
          const target = pageFiles.get(currentRoute);
          const ids = new Set([...target.html.matchAll(/\bid="([^"]+)"/gi)].map(([, id]) => id));
          if (!ids.has(decodeURIComponent(value.slice(1)))) {
            errors.push(`${currentRoute}: broken fragment link ${value}`);
          }
        }
        continue;
      }

      const url = resolveSiteUrl(value, currentRoute);
      if (!url) continue;
      const targetFile = fileForUrlPath(url.pathname);
      if (!targetFile || !existsSync(targetFile)) {
        errors.push(`${currentRoute}: broken ${attribute} ${value}`);
        continue;
      }
      if (attribute === "href" && url.hash && targetFile.endsWith(".html")) {
        const targetHtml = readFileSync(targetFile, "utf8");
        const ids = new Set([...targetHtml.matchAll(/\bid="([^"]+)"/gi)].map(([, id]) => id));
        if (!ids.has(decodeURIComponent(url.hash.slice(1)))) {
          errors.push(`${currentRoute}: broken fragment link ${value}`);
        }
      }
    }
  }
}

const expectedRoutes = new Set();
for (const pageId of PUBLISHED_LOCALIZED_PAGES) {
  for (const { code } of LOCALES) expectedRoutes.add(pagePath(pageId, code));
}
for (const pageId of ENGLISH_ONLY_PAGES) expectedRoutes.add(pagePath(pageId, DEFAULT_LOCALE));

for (const route of expectedRoutes) {
  if (!pageFiles.has(route)) errors.push(`Expected public route missing from build: ${route}`);
}

if (existsSync(legacySite)) {
  const legacyHtmlFiles = listFiles(legacySite).filter((file) => file.endsWith(".html"));
  const localeCodes = new Set(LOCALES.map(({ code }) => code));
  for (const file of legacyHtmlFiles) {
    const relative = path.relative(legacySite, file).split(path.sep).join("/");
    if (relative === "404.html") continue;
    const legacyRoute = relative === "index.html"
      ? "/"
      : relative.endsWith("/index.html")
        ? `/${relative.slice(0, -"index.html".length)}`
        : `/${relative}`;
    const parts = legacyRoute.split("/").filter(Boolean);
    if (
      parts.length >= 3 &&
      parts[0] === "apps" &&
      parts[1] === "irana-cams" &&
      localeCodes.has(parts[2])
    ) {
      continue;
    }
    const newFile = fileForUrlPath(legacyRoute);
    if (!newFile || !existsSync(newFile)) {
      errors.push(`Legacy English route is missing from dist/: ${legacyRoute}`);
    }
  }
}

for (const requiredFile of [
  "404.html",
  "CNAME",
  ".nojekyll",
  "robots.txt",
  "sitemap-index.xml",
  "site-version.json",
]) {
  if (!existsSync(path.join(dist, requiredFile))) errors.push(`Missing deploy file: ${requiredFile}`);
}

let siteBuildId = null;
try {
  const versionData = JSON.parse(readFileSync(path.join(dist, "site-version.json"), "utf8"));
  if (typeof versionData.version !== "string" || !versionData.version) {
    errors.push("site-version.json does not contain a build ID");
  } else {
    siteBuildId = versionData.version;
  }
} catch (error) {
  errors.push(`Could not read site-version.json: ${error.message}`);
}

for (const [route, { html }] of pageFiles) {
  const pageBuildId = html.match(/<meta\b[^>]*\bname="site-build-id"[^>]*\bcontent="([^"]+)"/i)?.[1];
  if (siteBuildId && pageBuildId !== siteBuildId) {
    errors.push(`${route}: embedded build ID does not match site-version.json`);
  }
  if (!html.includes("/site-version.json")) {
    errors.push(`${route}: site update checker is missing`);
  }
  if (!html.includes('name="color-scheme" content="light dark"')) {
    errors.push(`${route}: color-scheme support is missing`);
  }
  if (
    !html.includes("data-theme-toggle") ||
    !html.includes("theme-toggle-icon-sun") ||
    !html.includes("theme-toggle-icon-moon")
  ) {
    errors.push(`${route}: dark-mode toggle or its icons are missing`);
  }
  if (!html.includes("irana-site-theme")) {
    errors.push(`${route}: theme initialization is missing`);
  }
}

const robotsPath = path.join(dist, "robots.txt");
if (existsSync(robotsPath)) {
  const robots = readFileSync(robotsPath, "utf8");
  if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap-index.xml`)) {
    errors.push("robots.txt does not reference sitemap-index.xml");
  }
}

const sitemapIndexPath = path.join(dist, "sitemap-index.xml");
const sitemapUrls = new Set();
const sitemapEntries = new Map();
if (existsSync(sitemapIndexPath)) {
  const indexXml = readFileSync(sitemapIndexPath, "utf8");
  const sitemapLocations = [...indexXml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)]
    .map(([, loc]) => decodeEntities(loc.trim()));
  if (!sitemapLocations.length) errors.push("sitemap-index.xml contains no sitemap files");

  for (const location of sitemapLocations) {
    const sitemapUrl = new URL(location, SITE_URL);
    const sitemapFile = fileForUrlPath(sitemapUrl.pathname);
    if (!sitemapFile || !existsSync(sitemapFile)) {
      errors.push(`Sitemap file is missing: ${location}`);
      continue;
    }
    const entries = sitemapUrlEntries(readFileSync(sitemapFile, "utf8"));
    for (const entry of entries) {
      sitemapUrls.add(entry.loc);
      sitemapEntries.set(entry.loc, entry);
    }
  }
}

for (const route of expectedRoutes) {
  const url = new URL(route, SITE_URL).href;
  if (!sitemapUrls.has(url)) errors.push(`Published route is missing from sitemap: ${url}`);
}
for (const url of sitemapUrls) {
  if (url.endsWith("/404.html")) errors.push(`404 page must not be in sitemap: ${url}`);
  for (const locale of LOCALES.filter(({ code }) => code !== DEFAULT_LOCALE)) {
    for (const pageId of ENGLISH_ONLY_PAGES) {
      if (url === new URL(`/${locale.code}${pagePath(pageId, DEFAULT_LOCALE)}`, SITE_URL).href) {
        errors.push(`Unreviewed localized legal page is in sitemap: ${url}`);
      }
    }
  }
}

for (const pageId of PAGE_IDS) {
  const locales = availableLocalesForPage(pageId);
  for (const { code: locale } of locales) {
    const url = new URL(pagePath(pageId, locale), SITE_URL).href;
    const entry = sitemapEntries.get(url);
    if (!entry) continue;
    for (const { hreflang, href } of pageAlternates(pageId, SITE_URL)) {
      if (!entry.alternates.some((alternate) =>
        alternate.hreflang === hreflang && alternate.href === href
      )) {
        errors.push(`${url}: sitemap alternate for ${hreflang} is missing or incorrect`);
      }
    }
  }
}

if (errors.length) {
  console.error(`Built-site verification failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(
    `Built-site verification passed: ${htmlFiles.length} HTML pages, ${expectedRoutes.size} public routes, internal references, SEO links, and sitemap entries checked.`,
  );
}
