import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { SCREENSHOT_NAMES, SCREENSHOT_PLATFORMS } from "../src/data/screenshots.mjs";
import {
  LENS_APP_ICON,
  LENS_APP_ICON_SIZES,
  LENS_SCREENSHOTS,
} from "../src/data/lens-images.mjs";
import { DESK_SCREENSHOTS } from "../src/data/desk.mjs";
import { IDPHOTO_APP_ICON, IDPHOTO_SCREENSHOTS, idphotoScreenshotLocale } from "../src/data/idphoto.mjs";
import { getMessages } from "../src/data/locales.mjs";
import { NEW_APPS, isReleased, newAppsForLocale } from "../src/data/new-apps.mjs";
import { QUAY_APP_ICON, QUAY_SCREENSHOTS } from "../src/data/quay.mjs";
import {
  APP_STORE_URLS,
  DEFAULT_LOCALE,
  ENGLISH_ONLY_PAGES,
  GA_MEASUREMENT_ID,
  LOCALES,
  PAGE_IDS,
  PUBLISHED_LOCALIZED_PAGES,
  REDIRECTS,
  SITE_URL,
  availableLocalesForPage,
  camsScreenshotLocale,
  pageAlternates,
  pagePath,
  textDirection,
} from "../src/data/site-config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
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
    String.raw`(?:^|\s)${name}\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))`,
    "i",
  );
  const match = expression.exec(tag);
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

// Google Search Console's ownership file is plain text named .html, not a page.
const isGoogleVerificationFile = (file) => /^google[0-9a-f]+\.html$/.test(path.relative(dist, file));
const hreflangFor = (locale) => LOCALES.find(({ code }) => code === locale).hreflang;

// Forwarding pages have no layout, so they get their own check below.
const isRedirect = (file) => Object.hasOwn(REDIRECTS, routeForHtml(file));
const htmlFiles = listFiles(dist).filter((file) =>
  file.endsWith(".html") && !isGoogleVerificationFile(file) && !isRedirect(file)
);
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
    const lang = /<html\b[^>]*\blang="([^"]+)"/i.exec(html)?.[1];
    if (lang !== locale) errors.push(`${route}: html lang is ${lang ?? "missing"}, expected ${locale}`);
    const dir = /<html\b[^>]*\bdir="([^"]+)"/i.exec(html)?.[1];
    if (dir !== textDirection(locale)) errors.push(`${route}: text direction is ${dir ?? "missing"}`);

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
        targetLanguage === hreflangFor(locale) && targetHref === expectedCanonical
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
    if (file && existsSync(file)) errors.push(`English-only page was published in another language: ${unpublishedRoute}`);
  }
}

for (const [route, target] of Object.entries(REDIRECTS)) {
  const file = fileForUrlPath(route);
  if (!file || !existsSync(file)) {
    errors.push(`Forwarding page is missing: ${route}`);
    continue;
  }
  const html = readFileSync(file, "utf8");
  if (!html.includes(`content="0;url=${target}"`) || !html.includes(`href="${new URL(target, SITE_URL).href}"`)) {
    errors.push(`${route}: does not forward to ${target}`);
  }
  if (!pageFiles.has(target)) errors.push(`${route}: forwards to a page that does not exist: ${target}`);
}

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const currentRoute = routeForHtml(file);
  const tags = [...html.matchAll(/<(?:a|link|img|script|source|iframe|video|audio|form)\b[^>]*>/gi)];
  for (const [fullTag] of tags) {
    if (/^<img\b/i.test(fullTag)) {
      for (const dimension of ["width", "height"]) {
        const value = Number(getAttribute(fullTag, dimension));
        if (Number.isNaN(value) || value <= 0) {
          errors.push(`${currentRoute}: image is missing a valid ${dimension}: ${fullTag}`);
        }
      }
    }
    const srcset = getAttribute(fullTag, "srcset");
    if (srcset) {
      for (const candidate of srcset.split(",")) {
        const [value] = candidate.trim().split(/\s+/);
        const url = resolveSiteUrl(value, currentRoute);
        if (url && !existsSync(fileForUrlPath(url.pathname))) {
          errors.push(`${currentRoute}: broken srcset ${value}`);
        }
      }
    }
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

const optimizedImages = JSON.parse(readFileSync(path.join(root, "src/data/optimized-images.json"), "utf8"));
const deskRoute = pagePath("desk", DEFAULT_LOCALE);
const deskImageIds = [
  ...(pageFiles.get(deskRoute)?.html ?? "").matchAll(/<img\b[^>]*data-desk-image="([^"]+)"[^>]*>/gi),
].map(([, id]) => id);
for (const id of Object.keys(DESK_SCREENSHOTS)) {
  if (!deskImageIds.includes(id)) errors.push(`${deskRoute}: screenshot ${id} is not displayed`);
}
if (deskImageIds.length !== Object.keys(DESK_SCREENSHOTS).length) {
  errors.push(`${deskRoute}: expected ${Object.keys(DESK_SCREENSHOTS).length} Desk screenshots, found ${deskImageIds.length}`);
}

// Every language shows its own ID Photo screenshots where the app has them.
for (const { code } of LOCALES) {
  const route = pagePath("idphoto", code);
  const shown = [
    ...(pageFiles.get(route)?.html ?? "").matchAll(/<img\b[^>]*data-idphoto-image="([^"]+)"[^>]*>/gi),
  ].map(([, id]) => id).sort();
  const expected = Object.keys(IDPHOTO_SCREENSHOTS)
    .filter((id) => id.startsWith(`${idphotoScreenshotLocale(code)}-ip`)).sort();
  if (!expected.length || JSON.stringify(shown) !== JSON.stringify(expected)) {
    errors.push(`${route}: expected ID Photo screenshots ${expected.join(", ")}; found ${shown.join(", ")}`);
  }
}

for (const [pageId, app] of Object.entries(NEW_APPS)) {
  const route = pagePath(pageId, DEFAULT_LOCALE);
  const shown = [
    ...(pageFiles.get(route)?.html ?? "").matchAll(/<img\b[^>]*data-new-app-image="([^"]+)"[^>]*>/gi),
  ].map(([, id]) => id).sort();
  const expected = Object.keys(app.screenshots).sort();
  if (JSON.stringify(shown) !== JSON.stringify(expected)) {
    errors.push(`${route}: expected screenshots ${expected.join(", ")}; found ${shown.join(", ")}`);
  }
}

const lensRoute = pagePath("lens", DEFAULT_LOCALE);
const lensHtml = pageFiles.get(lensRoute)?.html ?? "";
const lensImageTags = [
  ...lensHtml.matchAll(/<img\b[^>]*data-lens-image="([^"]+)"[^>]*>/gi),
];
const expectedLensImageCount = Object.keys(LENS_SCREENSHOTS).length + 1;
if (lensImageTags.length !== expectedLensImageCount) {
  errors.push(`${lensRoute}: expected ${expectedLensImageCount} optimized Lens images, found ${lensImageTags.length}`);
}

const lensIconTags = lensImageTags.filter(([, id]) => id === "icon");
const lensIconTag = lensIconTags[0]?.[0] ?? "";
const lensIconVariants = optimizedImages.lens?.icon;
if (lensIconTags.length !== 1 || !lensIconVariants) {
  errors.push(`${lensRoute}: expected one optimized Lens app icon`);
} else {
  if (
    getAttribute(lensIconTag, "src") !== lensIconVariants["400"] ||
    getAttribute(lensIconTag, "sizes") !== LENS_APP_ICON_SIZES ||
    getAttribute(lensIconTag, "width") !== "195" ||
    getAttribute(lensIconTag, "height") !== "195" ||
    !getAttribute(lensIconTag, "alt")
  ) {
    errors.push(`${lensRoute}: app icon is missing optimized image attributes`);
  }
  for (const width of LENS_APP_ICON.widths) {
    if (!getAttribute(lensIconTag, "srcset")?.includes(`${lensIconVariants[width]} ${width}w`)) {
      errors.push(`${lensRoute}: app icon is missing its ${width}w variant`);
    }
  }
  if (
    getAttribute(lensIconTag, "fetchpriority") !== "high" ||
    getAttribute(lensIconTag, "loading") === "lazy"
  ) {
    errors.push(`${lensRoute}: hero app icon must load eagerly with high priority`);
  }
}

const usedLensScreenshots = new Set();
for (const match of lensImageTags) {
  const id = match[1];
  const tag = match[0];
  if (id === "icon") continue;
  const config = LENS_SCREENSHOTS[id];
  const variants = optimizedImages.lens?.screenshots?.[id];
  if (!config || !variants) {
    errors.push(`${lensRoute}: unknown or missing Lens screenshot configuration ${id}`);
    continue;
  }
  usedLensScreenshots.add(id);
  if (
    getAttribute(tag, "src") !== variants["600"] ||
    getAttribute(tag, "sizes") !== config.sizes ||
    getAttribute(tag, "width") !== String(config.width) ||
    getAttribute(tag, "height") !== String(config.height) ||
    !getAttribute(tag, "alt")
  ) {
    errors.push(`${lensRoute}: ${id} is missing optimized image attributes`);
  }
  for (const width of config.widths) {
    if (!getAttribute(tag, "srcset")?.includes(`${variants[width]} ${width}w`)) {
      errors.push(`${lensRoute}: ${id} is missing its ${width}w variant`);
    }
  }
}
for (const id of Object.keys(LENS_SCREENSHOTS)) {
  if (!usedLensScreenshots.has(id)) errors.push(`${lensRoute}: screenshot ${id} is not displayed`);
}

// Things every page needs, whatever its template.
const storeUrls = new Set(Object.values(APP_STORE_URLS));
for (const pageId of PAGE_IDS) {
  for (const { code: locale } of availableLocalesForPage(pageId)) {
    const route = pagePath(pageId, locale);
    const html = pageFiles.get(route)?.html;
    if (!html) continue; // reported below as a missing route
    const meta = getMessages(locale).meta[pageId];
    const title = decodeEntities(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "");
    if (title !== meta.title) errors.push(`${route}: page title is "${title}"; expected "${meta.title}"`);
    const description = decodeEntities(
      html.match(/<meta\b[^>]*\bname="description"[^>]*\bcontent="([^"]*)"/i)?.[1] ?? "",
    );
    if (!description.startsWith(meta.description)) errors.push(`${route}: description does not match the locale data`);
    if ((html.match(/<h1\b/gi) ?? []).length !== 1 || /<h1\b[^>]*>\s*<\/h1>/i.test(html)) {
      errors.push(`${route}: expected exactly one h1 with text`);
    }
    if (/<meta\b[^>]*\bcontent="[^"]*noindex/i.test(html)) errors.push(`${route}: is hidden from search engines`);
    for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
      if (getAttribute(tag, "alt") === null) errors.push(`${route}: image without alt: ${tag.slice(0, 120)}`);
    }
    if (GA_MEASUREMENT_ID && !html.includes("data-analytics-consent")) {
      errors.push(`${route}: cookie banner is missing`);
    }
    for (const [, url] of html.matchAll(/href="(https:\/\/apps\.apple\.com\/[^"]*)"/gi)) {
      if (!storeUrls.has(url)) errors.push(`${route}: App Store link is not in APP_STORE_URLS: ${url}`);
    }
    if (isReleased(pageId) && NEW_APPS[pageId] && /coming soon/i.test(html)) {
      errors.push(`${route}: says "Coming soon" although the app has an App Store link`);
    }
    const visibleText = html.slice(html.search(/<body\b/i))
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, "")
      .replace(/<[^>]*>/g, "");
    const leftover = /`|\bundefined\b|\[object |\{(?:cams|lens|device|screen|date|email)\}/.exec(visibleText)?.[0];
    if (leftover) errors.push(`${route}: visible text contains ${leftover}`);
    const glued = /[\p{Script=Latin}\d](<a\b[^>]*>)|<\/a>(?=[\p{Script=Latin}\d])/u.exec(
      html.slice(html.search(/<main\b/i), html.search(/<\/main>/i)),
    );
    if (glued) errors.push(`${route}: no space between a word and a link: ${glued[0]}`);
  }
}

// Older iPhones ignore the unprefixed blur and the newer (width < 600px) form.
const homeStyles = pageFiles.get("/")?.html.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi)?.join("") ?? "";
if (!homeStyles.includes("-webkit-backdrop-filter")) errors.push("Built CSS lost the -webkit-backdrop-filter prefix");
if (/@media[^{]*\(\s*width\s*[<>]/.test(homeStyles)) errors.push("Built CSS uses range media queries that older iPhones ignore");

for (const { code } of LOCALES) {
  const route = pagePath("home", code);
  const html = pageFiles.get(route)?.html ?? "";
  const hero = html.match(/<div class="hero-screen">\s*(<img\b[^>]*>)/i)?.[1];
  const featureImages = [
    ...html.matchAll(/<div class="feature-visual">\s*(<img\b[^>]*>)/gi),
  ].map(([, image]) => image);
  if (!hero || getAttribute(hero, "fetchpriority") !== "high" || getAttribute(hero, "loading") === "lazy") {
    errors.push(`${route}: hero image must load eagerly with high priority`);
  }
  const expectedFeatureImageCount = 5 + newAppsForLocale(code).length;
  if (featureImages.length !== expectedFeatureImageCount) {
    errors.push(`${route}: expected ${expectedFeatureImageCount} below-the-fold feature image(s), found ${featureImages.length}`);
  }
  for (const feature of featureImages) {
    if (getAttribute(feature, "loading") !== "lazy") {
      errors.push(`${route}: below-the-fold feature images must load lazily`);
    }
  }
  for (const [name, tag] of [["02-dashboard", hero], ["03-live-view", featureImages[0]]]) {
    const variants = optimizedImages.screenshots[code].iphone[name];
    if (!tag || getAttribute(tag, "src") !== variants["600"] || !getAttribute(tag, "sizes")) {
      errors.push(`${route}: ${name} is missing its optimized responsive image`);
    }
    for (const width of [320, 600, 840]) {
      if (!getAttribute(tag ?? "", "srcset")?.includes(`${variants[width]} ${width}w`)) {
        errors.push(`${route}: ${name} is missing its ${width}w variant`);
      }
    }
  }
  if (/<link\b[^>]*\brel="stylesheet"/i.test(html)) {
    errors.push(`${route}: homepage has a render-blocking stylesheet`);
  }
}

for (const { code } of LOCALES) {
  const route = pagePath("cams", code);
  const html = pageFiles.get(route)?.html ?? "";
  for (const [platform, config] of Object.entries(SCREENSHOT_PLATFORMS)) {
    const panel = new RegExp(
      String.raw`<section\b[^>]*\bid="platform-panel-${platform}"[^>]*>([\s\S]*?)</section>`,
      "i",
    ).exec(html)?.[1] ?? "";
    const tags = [...panel.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
    if (tags.length !== SCREENSHOT_NAMES.length) {
      errors.push(`${route}: ${platform} gallery has ${tags.length} images, expected ${SCREENSHOT_NAMES.length}`);
    }
    for (const [index, name] of SCREENSHOT_NAMES.entries()) {
      const tag = tags[index] ?? "";
      const variants = optimizedImages.screenshots[code][platform][name];
      if (
        getAttribute(tag, "src") !== variants["600"] ||
        getAttribute(tag, "sizes") !== config.sizes ||
        getAttribute(tag, "width") !== String(config.width) ||
        getAttribute(tag, "height") !== String(config.height) ||
        getAttribute(tag, "loading") !== "lazy"
      ) {
        errors.push(`${route}: ${platform}/${name} is missing optimized image attributes`);
      }
      for (const width of config.widths) {
        if (!getAttribute(tag, "srcset")?.includes(`${variants[width]} ${width}w`)) {
          errors.push(`${route}: ${platform}/${name} is missing its ${width}w variant`);
        }
      }
    }
  }
}

const imageGroups = [
  { variants: optimizedImages.icon, source: "public/assets/irana-cams-icon.png" },
  { variants: optimizedImages.lens.icon, source: LENS_APP_ICON.source },
  { variants: optimizedImages.desk.icon, source: "public/assets/irana-desk-icon.png" },
  { variants: optimizedImages.idphoto.icon, source: IDPHOTO_APP_ICON.source },
  ...Object.entries(IDPHOTO_SCREENSHOTS).map(([id, config]) => ({
    variants: optimizedImages.idphoto.screenshots[id],
    source: config.source,
  })),
  ...Object.entries(NEW_APPS).flatMap(([pageId, app]) => [
    { variants: optimizedImages.newApps[pageId].icon, source: app.icon.source },
    ...Object.entries(app.screenshots).map(([id, config]) => ({
      variants: optimizedImages.newApps[pageId].screenshots[id],
      source: config.source,
    })),
  ]),
  { variants: optimizedImages.quay.icon, source: QUAY_APP_ICON.source },
  ...Object.entries(QUAY_SCREENSHOTS).map(([id, config]) => ({
    variants: optimizedImages.quay.screenshots[id],
    source: config.source,
  })),
  ...Object.entries(DESK_SCREENSHOTS).map(([id, config]) => ({
    variants: optimizedImages.desk.screenshots[id],
    source: config.source,
  })),
  ...Object.entries(LENS_SCREENSHOTS).map(([id, config]) => ({
    variants: optimizedImages.lens.screenshots[id],
    source: config.source,
  })),
  ...LOCALES.flatMap(({ code }) => {
    const sourceLocale = camsScreenshotLocale(code);
    const prefix = sourceLocale === DEFAULT_LOCALE ? "" : `${sourceLocale}/`;
    return Object.keys(SCREENSHOT_PLATFORMS).flatMap((platform) =>
      SCREENSHOT_NAMES.map((name) => ({
        variants: optimizedImages.screenshots[code][platform][name],
        source: `image-sources/screenshots/${prefix}${platform}/${name}.jpg`,
      }))
    );
  }),
];
const imageChecks = await Promise.all(imageGroups.flatMap(({ variants, source }) => Object.entries(variants).map(async ([width, value]) => {
  const url = new URL(value, SITE_URL);
  const file = fileForUrlPath(url.pathname);
  if (!file || !existsSync(file)) {
    return [`Missing optimized image: ${value}`];
  }
  const data = readFileSync(file);
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 16);
  const metadata = await sharp(data).metadata();
  const imageErrors = [];
  if (url.searchParams.get("v") !== hash || metadata.format !== "webp" || metadata.width !== Number(width)) {
    imageErrors.push(`Invalid optimized image: ${value}`);
  }
  let maxSize = 150;
  if (Number(width) > 1200) maxSize = 500;
  else if (Number(width) > 840) maxSize = 250;
  if (data.length > maxSize * 1024) imageErrors.push(`Optimized image exceeds ${maxSize} KiB: ${value}`);
  if (data.length >= statSync(path.join(root, source)).size) {
    imageErrors.push(`Optimized image is not smaller than its source: ${value}`);
  }
  return imageErrors;
})));
errors.push(...imageChecks.flat());

function luminance(hex) {
  const digits = hex.slice(1);
  const full = digits.length === 3 ? [...digits].map((digit) => digit + digit).join("") : digits;
  const channels = full.match(/[0-9a-f]{2}/gi).map((value) => {
    const channel = Number.parseInt(value, 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(first, second) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

const css = readFileSync(path.join(root, "src/styles/site.css"), "utf8");
function themeBlock(selector) {
  const start = css.indexOf(`${selector} {`);
  return start === -1 ? null : css.slice(start + selector.length + 2).split("}")[0];
}
const lightTheme = themeBlock(":root") ?? "";
const colorPairs = [
  ["eyebrow on the page", "eyebrow", "paper"],
  ["link on the page", "link", "paper"],
];
for (const selector of [":root", ':root[data-theme="dark"]']) {
  const block = themeBlock(selector) ?? "";
  // The dark theme only overrides some variables; the rest come from :root.
  const color = (name) =>
    new RegExp(`--${name}:\\s*(#(?:[0-9a-f]{3}){1,2})\\b`, "i").exec(block)?.[1] ??
    new RegExp(`--${name}:\\s*(#(?:[0-9a-f]{3}){1,2})\\b`, "i").exec(lightTheme)?.[1];
  for (const [label, foregroundName, backgroundName] of colorPairs) {
    const foreground = color(foregroundName);
    const background = color(backgroundName);
    if (!foreground || !background) {
      errors.push(`${selector}: --${foregroundName} or --${backgroundName} is missing`);
      continue;
    }
    if (contrast(foreground, background) < 4.5) {
      errors.push(`${selector}: ${label} contrast is below 4.5:1`);
    }
  }
  // Button labels sit on a gradient, so every colour in it must be dark enough.
  const gradient = /--button-gradient:([^;]*);/.exec(block)?.[1] ?? /--button-gradient:([^;]*);/.exec(lightTheme)?.[1] ?? "";
  const stops = gradient.match(/#[0-9a-f]{6}\b/gi) ?? [];
  if (!stops.length) errors.push(`${selector}: --button-gradient has no colours to check`);
  for (const stop of stops) {
    if (contrast(color("white"), stop) < 4.5) {
      errors.push(`${selector}: primary button label contrast is below 4.5:1 on ${stop}`);
    }
  }
}

// Pages without JavaScript have no data-theme, so a media query repeats the
// dark theme for them. The two blocks must not drift apart.
const normalizeBlock = (block) => (block ?? "").replace(/\s+/g, " ").trim();
if (
  !themeBlock(":root:not([data-theme])") ||
  normalizeBlock(themeBlock(":root:not([data-theme])")) !== normalizeBlock(themeBlock(':root[data-theme="dark"]'))
) {
  errors.push("site.css: the no-script dark theme does not match the dark theme");
}
// Link colours must not override button labels (the 404 page's home button).
if (/\.narrow-page a\s*\{/.test(css)) {
  errors.push("site.css: `.narrow-page a` must exclude `.button`");
}

const expectedRoutes = new Set();
for (const pageId of PUBLISHED_LOCALIZED_PAGES) {
  for (const { code } of LOCALES) expectedRoutes.add(pagePath(pageId, code));
}
for (const pageId of ENGLISH_ONLY_PAGES) expectedRoutes.add(pagePath(pageId, DEFAULT_LOCALE));

for (const route of expectedRoutes) {
  if (!pageFiles.has(route)) errors.push(`Expected public route missing from build: ${route}`);
}

// Routes of the retired pre-Astro site. They are public URLs that must keep
// resolving after any restructuring.
for (const legacyRoute of [
  "/",
  "/about/",
  "/apps/",
  "/apps/irana-cams/",
  "/apps/irana-cams/privacy/",
  "/apps/irana-cams/support/",
]) {
  const file = fileForUrlPath(legacyRoute);
  if (!file || !existsSync(file)) {
    errors.push(`Legacy English route is missing from dist/: ${legacyRoute}`);
  }
}

// Source images must stay out of the deployed site.
for (const directory of ["assets/screenshots", "assets/lens"]) {
  if (existsSync(path.join(dist, directory))) {
    errors.push(`Source images were deployed: /${directory}/`);
  }
}

for (const requiredFile of [
  "404.html",
  "google7661e1bfea7ff779.html", // Search Console ownership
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
  if (/^Disallow:\s*\/\s*$/im.test(robots)) errors.push("robots.txt blocks the whole site");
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
        errors.push(`English-only page is in the sitemap in another language: ${url}`);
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

// GitHub Pages cannot send headers, so each page carries its CSP in a meta tag.
// Every inline script and style must be covered by a hash in that policy.
for (const file of htmlFiles) {
  const route = routeForHtml(file);
  const html = readFileSync(file, "utf8");
  const policyTag = html.match(/<meta\b[^>]*http-equiv="content-security-policy"[^>]*>/i)?.[0];
  const policy = policyTag ? getAttribute(policyTag, "content") : null;
  if (!policy) {
    errors.push(`${route}: Content-Security-Policy meta tag is missing`);
    continue;
  }
  const directives = new Map(
    policy.split(";").map((directive) => directive.trim()).filter(Boolean).map((directive) => {
      const [name, ...sources] = directive.split(/\s+/);
      return [name, sources];
    }),
  );
  for (const [kind, expression] of [
    ["script", /<script\b(?![^>]*\b(?:src=|type="application\/(?:ld\+)?json"))[^>]*>([\s\S]*?)<\/script>/gi],
    ["style", /<style\b[^>]*>([\s\S]*?)<\/style>/gi],
  ]) {
    const sources = directives.get(`${kind}-src`) ?? [];
    for (const [, body] of html.matchAll(expression)) {
      if (!body.trim()) continue;
      const hash = `'sha256-${createHash("sha256").update(body).digest("base64")}'`;
      if (!sources.includes(hash)) {
        errors.push(`${route}: inline ${kind} is not allowed by the CSP (${hash})`);
      }
    }
  }
  // Images named only in meta tags and structured data are not caught by the
  // link check above.
  const referencedImages = [];
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const name = getAttribute(tag, "property") ?? getAttribute(tag, "name");
    if (name === "og:image" || name === "twitter:image") {
      referencedImages.push([name, getAttribute(tag, "content")]);
    }
  }
  for (const [, body] of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try {
      data = JSON.parse(body);
    } catch (error) {
      errors.push(`${route}: structured data is not valid JSON (${error.message})`);
      continue;
    }
    const collect = (node) => {
      if (!node || typeof node !== "object") return;
      for (const [key, value] of Object.entries(node)) {
        if ((key === "logo" || key === "image") && typeof value === "string") {
          referencedImages.push([`structured data ${key}`, value]);
        } else {
          collect(value);
        }
      }
    };
    collect(data);
  }
  for (const [label, value] of referencedImages) {
    const url = value ? resolveSiteUrl(value, route) : null;
    const imageFile = url ? fileForUrlPath(url.pathname) : null;
    if (!imageFile || !existsSync(imageFile)) {
      errors.push(`${route}: ${label} does not exist in the build: ${value ?? "missing"}`);
    }
  }
  if (route !== "/404.html") {
    for (const property of ["og:title", "og:description", "og:url", "og:image", "twitter:card"]) {
      if (!new RegExp(`<meta\\b[^>]*(?:property|name)="${property}"[^>]*\\bcontent="[^"]+"`, "i").test(html)) {
        errors.push(`${route}: ${property} meta tag is missing`);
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
