import { DEFAULT_LOCALE, ENGLISH_ONLY_PAGES, LOCALES, PAGE_IDS, PUBLISHED_LOCALIZED_PAGES, availableLocalesForPage, pagePath } from "../src/data/site-config.mjs";
import { getMessages, messages } from "../src/data/locales.mjs";
import { SCREENSHOT_PLATFORMS } from "../src/data/screenshots.mjs";
import { getLens } from "../src/data/lens.mjs";
import { getDesk } from "../src/data/desk.mjs";
import { getIdphoto } from "../src/data/idphoto.mjs";
import { getGuides } from "../src/data/guides.mjs";
import { getQuay } from "../src/data/quay.mjs";
import { existsSync } from "node:fs";
import { GUIDE_PAGES, TEXT_PAGES } from "../src/data/site-config.mjs";

// Search results cut descriptions much longer than this.
const MAX_DESCRIPTION_LENGTH = 170;

const errors = [];
const requiredContent = ["ui", "home", "apps", "games", "about", "cams", "notFound"];

const localizedReference = {
  ...messages[DEFAULT_LOCALE],
  meta: Object.fromEntries(
    Object.entries(messages[DEFAULT_LOCALE].meta)
      .filter(([pageId]) => !ENGLISH_ONLY_PAGES.includes(pageId)),
  ),
};

function compareShape(reference, candidate, locale, path = "messages") {
  if (Array.isArray(reference)) {
    if (!Array.isArray(candidate)) {
      errors.push(`${locale}: ${path} must be an array`);
      return;
    }
    if (reference.length !== candidate.length) {
      errors.push(
        `${locale}: ${path} has ${candidate.length} entries; expected ${reference.length}`,
      );
    }
    for (let index = 0; index < Math.min(reference.length, candidate.length); index += 1) {
      compareShape(reference[index], candidate[index], locale, `${path}[${index}]`);
    }
    return;
  }

  if (reference && typeof reference === "object") {
    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
      errors.push(`${locale}: ${path} must be an object`);
      return;
    }
    const referenceKeys = Object.keys(reference);
    const candidateKeys = Object.keys(candidate);
    for (const key of referenceKeys) {
      if (!Object.hasOwn(candidate, key)) {
        errors.push(`${locale}: missing ${path}.${key}`);
      } else {
        compareShape(reference[key], candidate[key], locale, `${path}.${key}`);
      }
    }
    for (const key of candidateKeys) {
      if (!Object.hasOwn(reference, key)) errors.push(`${locale}: unexpected ${path}.${key}`);
    }
    return;
  }

  if (typeof candidate !== typeof reference) {
    errors.push(`${locale}: ${path} has type ${typeof candidate}; expected ${typeof reference}`);
  } else if (typeof candidate === "string" && candidate.trim() === "") {
    errors.push(`${locale}: ${path} is empty`);
  }
}

for (const { code } of LOCALES) {
  const localeMessages = messages[code];
  if (!localeMessages) {
    errors.push(`Missing locale data: ${code}`);
    continue;
  }

  for (const section of requiredContent) {
    if (!Object.hasOwn(localeMessages, section)) errors.push(`${code}: missing ${section} content`);
  }
  for (const pageId of PAGE_IDS) {
    const pageLocales = ENGLISH_ONLY_PAGES.includes(pageId)
      ? [DEFAULT_LOCALE]
      : LOCALES.map(({ code: localeCode }) => localeCode);
    if (!pageLocales.includes(code)) continue;
    if (!localeMessages.meta?.[pageId]?.title) {
      errors.push(`${code}: missing metadata title for ${pageId}`);
    }
    const description = localeMessages.meta?.[pageId]?.description;
    if (!description) {
      errors.push(`${code}: missing metadata description for ${pageId}`);
    } else if (description.length > MAX_DESCRIPTION_LENGTH) {
      errors.push(
        `${code}: metadata description for ${pageId} is ${description.length} characters; the limit is ${MAX_DESCRIPTION_LENGTH}`,
      );
    }
  }

  // Platform ids and their order belong to the screenshot configuration; the
  // locale data only supplies the text for each one.
  const platformIds = Object.keys(localeMessages.cams?.platforms ?? {}).sort();
  if (JSON.stringify(platformIds) !== JSON.stringify(Object.keys(SCREENSHOT_PLATFORMS).sort())) {
    errors.push(`${code}: cams.platforms must have exactly one entry per screenshot platform`);
  }

  if (code !== DEFAULT_LOCALE) {
    compareShape(localizedReference, {
      ...localeMessages,
      meta: Object.fromEntries(
        Object.entries(localeMessages.meta ?? {})
          .filter(([pageId]) => !ENGLISH_ONLY_PAGES.includes(pageId)),
      ),
    }, code);
  }

  if (code !== DEFAULT_LOCALE) {
    try {
      compareShape(getLens(DEFAULT_LOCALE), getLens(code), code, "lens");
      compareShape(getDesk(DEFAULT_LOCALE), getDesk(code), code, "desk");
      compareShape(getIdphoto(DEFAULT_LOCALE), getIdphoto(code), code, "idphoto");
      compareShape(getGuides(DEFAULT_LOCALE), getGuides(code), code, "guides");
      compareShape(getQuay(DEFAULT_LOCALE), getQuay(code), code, "quay");
    } catch (error) {
      errors.push(`${code}: ${error.message}`);
    }
  }
  for (const pageId of [...GUIDE_PAGES, ...TEXT_PAGES]) {
    if (!availableLocalesForPage(pageId).some((locale) => locale.code === code)) continue;
    const file = new URL(`../src/page-content/${pageId}/${code}.astro`, import.meta.url);
    if (!existsSync(file)) errors.push(`${code}: missing src/page-content/${pageId}/${code}.astro`);
  }

  try {
    if (getMessages(code) !== localeMessages) errors.push(`${code}: getMessages returned different data`);
  } catch (error) {
    errors.push(`${code}: ${error.message}`);
  }
}

const expectedRoutes = new Map();
for (const pageId of PUBLISHED_LOCALIZED_PAGES) {
  for (const { code } of LOCALES) {
    const route = pagePath(pageId, code);
    if (expectedRoutes.has(route)) errors.push(`Route collision at ${route}`);
    expectedRoutes.set(route, { pageId, locale: code });
  }
}
for (const pageId of ENGLISH_ONLY_PAGES) {
  const route = pagePath(pageId, DEFAULT_LOCALE);
  if (expectedRoutes.has(route)) errors.push(`Route collision at ${route}`);
  expectedRoutes.set(route, { pageId, locale: DEFAULT_LOCALE });
}

for (const pageId of PAGE_IDS) {
  const expectedLocales = ENGLISH_ONLY_PAGES.includes(pageId)
    ? [DEFAULT_LOCALE]
    : LOCALES.map(({ code }) => code);
  const availableLocales = availableLocalesForPage(pageId).map(({ code }) => code);
  if (JSON.stringify(availableLocales) !== JSON.stringify(expectedLocales)) {
    errors.push(`${pageId}: available locale list does not match the publication policy`);
  }
}

if (errors.length) {
  console.error(`Locale check failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(
    `Locale check passed: ${LOCALES.length} locales, ${expectedRoutes.size} published routes, and complete translation data.`,
  );
}
