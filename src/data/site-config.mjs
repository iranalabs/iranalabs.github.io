export const SITE_URL = "https://iranalabs.com";
export const DEFAULT_LOCALE = "en";

export const LOCALES = [
  {
    code: "en",
    nativeName: "English",
    hreflang: "en",
    ogLocale: "en_US",
    badgeLocale: "en-us",
    flagEmoji: "🇺🇸",
  },
  {
    code: "es-419",
    nativeName: "Español (Latinoamérica)",
    hreflang: "es-419",
    ogLocale: "es_LA",
    badgeLocale: "es-mx",
    flagEmoji: "🇲🇽",
  },
  {
    code: "pt-BR",
    nativeName: "Português (Brasil)",
    hreflang: "pt-BR",
    ogLocale: "pt_BR",
    badgeLocale: "pt-br",
    flagEmoji: "🇧🇷",
  },
  {
    code: "de",
    nativeName: "Deutsch",
    hreflang: "de",
    ogLocale: "de_DE",
    badgeLocale: "de-de",
    flagEmoji: "🇩🇪",
  },
  {
    code: "fr",
    nativeName: "Français",
    hreflang: "fr",
    ogLocale: "fr_FR",
    badgeLocale: "fr-fr",
    flagEmoji: "🇫🇷",
  },
  {
    code: "ja",
    nativeName: "日本語",
    hreflang: "ja",
    ogLocale: "ja_JP",
    badgeLocale: "ja-jp",
    flagEmoji: "🇯🇵",
  },
];

export const PUBLISHED_LOCALIZED_PAGES = ["home", "apps", "about", "cams"];
export const ENGLISH_ONLY_PAGES = [
  "privacy",
  "support",
  "lens",
  "lensPrivacy",
  "lensSupport",
];
export const PAGE_IDS = [
  ...PUBLISHED_LOCALIZED_PAGES,
  ...ENGLISH_ONLY_PAGES,
];

const PAGE_PATHS = {
  home: "/",
  apps: "/apps/",
  about: "/about/",
  cams: "/apps/irana-cams/",
  privacy: "/apps/irana-cams/privacy/",
  support: "/apps/irana-cams/support/",
  lens: "/apps/irana-lens/",
  lensPrivacy: "/apps/irana-lens/privacy/",
  lensSupport: "/apps/irana-lens/support/",
};

export function pagePath(pageId, locale = DEFAULT_LOCALE) {
  if (!PAGE_PATHS[pageId]) {
    throw new Error(`Unknown page ID: ${pageId}`);
  }
  if (!LOCALES.some(({ code }) => code === locale)) {
    throw new Error(`Unknown locale: ${locale}`);
  }
  if (ENGLISH_ONLY_PAGES.includes(pageId) && locale !== DEFAULT_LOCALE) {
    throw new Error(`${pageId} is not published in ${locale}`);
  }

  const englishPath = PAGE_PATHS[pageId];
  return locale === DEFAULT_LOCALE
    ? englishPath
    : `/${locale}${englishPath}`;
}

export function availableLocalesForPage(pageId) {
  return ENGLISH_ONLY_PAGES.includes(pageId)
    ? LOCALES.filter(({ code }) => code === DEFAULT_LOCALE)
    : LOCALES;
}

export function pageAlternates(pageId, siteUrl = SITE_URL) {
  const alternates = availableLocalesForPage(pageId).map(({ code, hreflang }) => ({
    hreflang,
    href: new URL(pagePath(pageId, code), siteUrl).href,
  }));
  alternates.push({
    hreflang: "x-default",
    href: new URL(pagePath(pageId, DEFAULT_LOCALE), siteUrl).href,
  });
  return alternates;
}
