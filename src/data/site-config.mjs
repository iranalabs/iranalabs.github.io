export const SITE_URL = "https://iranalabs.com";
export const DEFAULT_LOCALE = "en";

export const LOCALES = [
  {
    code: "en",
    nativeName: "English",
    hreflang: "en",
    ogLocale: "en_US",
    badgeLocale: "en-us",
    badgeWidth: 120,
  },
  {
    code: "es-419",
    nativeName: "Español (Latinoamérica)",
    // Google reads "es" but not "es-419". The address and html lang keep es-419.
    hreflang: "es",
    ogLocale: "es_LA",
    badgeLocale: "es-mx",
    badgeWidth: 120,
  },
  {
    code: "pt-BR",
    nativeName: "Português (Brasil)",
    hreflang: "pt-BR",
    ogLocale: "pt_BR",
    badgeLocale: "pt-br",
    badgeWidth: 120,
  },
  {
    code: "de",
    nativeName: "Deutsch",
    hreflang: "de",
    ogLocale: "de_DE",
    badgeLocale: "de-de",
    badgeWidth: 120,
  },
  {
    code: "fr",
    nativeName: "Français",
    hreflang: "fr",
    ogLocale: "fr_FR",
    badgeLocale: "fr-fr",
    badgeWidth: 127,
  },
  {
    code: "ja",
    nativeName: "日本語",
    hreflang: "ja",
    ogLocale: "ja_JP",
    badgeLocale: "ja-jp",
    badgeWidth: 109,
  },
  // iRana Cams is not in the languages below, so its page shows the English
  // screenshots.
  {
    code: "id",
    nativeName: "Bahasa Indonesia",
    hreflang: "id",
    ogLocale: "id_ID",
    badgeLocale: "id-id",
    badgeWidth: 120,
    camsScreenshots: "en",
  },
  {
    code: "tr",
    nativeName: "Türkçe",
    hreflang: "tr",
    ogLocale: "tr_TR",
    badgeLocale: "tr-tr",
    badgeWidth: 151,
    camsScreenshots: "en",
  },
  {
    code: "ar",
    nativeName: "العربية",
    hreflang: "ar",
    ogLocale: "ar_AR",
    badgeLocale: "ar-ar",
    badgeWidth: 120,
    dir: "rtl",
    camsScreenshots: "en",
  },
];

// Google Analytics 4 measurement ID (G-XXXXXXXXXX). While it is empty, the
// site loads no analytics, shows no consent banner and keeps its strict CSP.
export const GA_MEASUREMENT_ID = "G-X6N0HD01SV";

export const APP_STORE_URLS = {
  cams: "https://apps.apple.com/app/id6827603569",
  lens: "https://apps.apple.com/app/id6846384234",
  desk: "https://apps.apple.com/app/id6848500058",
  idphoto: "https://apps.apple.com/app/id6850138246",
  quay: "https://apps.apple.com/app/id6852170222",
  solarPeek: "https://apps.apple.com/app/id6853151716",
};

// The studio's social accounts, linked in the footer and listed as sameAs in the
// structured data. Add a new account here and both pick it up.
export const SOCIAL_LINKS = [
  { name: "X", url: "https://x.com/iranalabs" },
  { name: "Instagram", url: "https://www.instagram.com/iranalabs/" },
  { name: "Facebook", url: "https://www.facebook.com/iranalabs" },
  { name: "YouTube", url: "https://www.youtube.com/@iRanaLabs" },
];

export function textDirection(locale = DEFAULT_LOCALE) {
  return LOCALES.find(({ code }) => code === locale).dir ?? "ltr";
}

// The language of the iRana Cams screenshots shown on a locale's pages.
export function camsScreenshotLocale(locale = DEFAULT_LOCALE) {
  return LOCALES.find(({ code }) => code === locale).camsScreenshots ?? locale;
}

// Apple's "Download on the App Store" artwork is self-hosted so that product
// pages do not contact Apple before a visitor clicks. Every badge is 40 units
// tall; the width differs by language.
export function appStoreBadge(locale = DEFAULT_LOCALE) {
  const { badgeLocale, badgeWidth } = LOCALES.find(({ code }) => code === locale);
  return {
    src: `/assets/badges/app-store-${badgeLocale}.svg`,
    width: badgeWidth,
    height: 40,
  };
}

// Privacy, support and other pages whose words are in src/page-content.
export const TEXT_PAGES = [
  "sitePrivacy",
  "privacy",
  "support",
  "lensPrivacy",
  "lensSupport",
  "deskPrivacy",
  "deskSupport",
  "quotePrivacy",
  "quoteSupport",
  "idphotoPrivacy",
  "idphotoSupport",
  "quayPrivacy",
  "quaySupport",
];
export const GUIDE_PAGES = ["guideOldIphoneCamera", "guidePassportPhoto"];
export const PUBLISHED_LOCALIZED_PAGES = ["home", "apps", "games", "about", "cams", "lens", "desk", "idphoto", "quay", "guides", ...GUIDE_PAGES, ...TEXT_PAGES];
// A page listed here is built in English only and gets no language menu.
export const ENGLISH_ONLY_PAGES = ["goodFirst", "goodFirstPrivacy", "goodFirstSupport", "humnest", "humnestPrivacy", "humnestSupport", "solarPeek", "solarPeekPrivacy", "solarPeekSupport"];
export const PAGE_IDS = [
  ...PUBLISHED_LOCALIZED_PAGES,
  ...ENGLISH_ONLY_PAGES,
];

const PAGE_PATHS = {
  home: "/",
  apps: "/apps/",
  about: "/about/",
  sitePrivacy: "/privacy/",
  cams: "/apps/irana-cams/",
  privacy: "/apps/irana-cams/privacy/",
  support: "/apps/irana-cams/support/",
  lens: "/apps/irana-lens/",
  lensPrivacy: "/apps/irana-lens/privacy/",
  lensSupport: "/apps/irana-lens/support/",
  desk: "/apps/irana-desk/",
  deskPrivacy: "/apps/irana-desk/privacy/",
  deskSupport: "/apps/irana-desk/support/",
  quotePrivacy: "/apps/irana-quote/privacy/",
  quoteSupport: "/apps/irana-quote/support/",
  idphoto: "/apps/idphoto/",
  idphotoPrivacy: "/apps/idphoto/privacy/",
  idphotoSupport: "/apps/idphoto/support/",
  games: "/games/",
  quay: "/games/harbor-glow/",
  quayPrivacy: "/games/harbor-glow/privacy/",
  quaySupport: "/games/harbor-glow/support/",
  goodFirst: "/apps/good-first/",
  goodFirstPrivacy: "/apps/good-first/privacy/",
  goodFirstSupport: "/apps/good-first/support/",
  humnest: "/apps/humnest/",
  humnestPrivacy: "/apps/humnest/privacy/",
  humnestSupport: "/apps/humnest/support/",
  solarPeek: "/apps/solar-peek/",
  solarPeekPrivacy: "/apps/solar-peek/privacy/",
  solarPeekSupport: "/apps/solar-peek/support/",
  guides: "/guides/",
  guideOldIphoneCamera: "/guides/old-iphone-security-camera/",
  guidePassportPhoto: "/guides/passport-photo-at-home/",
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

// Addresses without a page of their own that are in use elsewhere, each with the
// page it forwards to. The App Store listing of iRana Cams gives its translated
// website, privacy and support links with the language last.
export const REDIRECTS = Object.fromEntries(
  ["es-419", "pt-BR", "de", "fr", "ja"].flatMap((locale) =>
    ["cams", "privacy", "support"].map((pageId) => [
      `/apps/irana-cams/${locale}/${PAGE_PATHS[pageId].replace(PAGE_PATHS.cams, "")}`,
      pagePath(pageId, locale),
    ]),
  ),
);

// Whether a page belongs to one app or game, so the menu can mark Apps.
export function isAppPage(pageId) {
  return /^\/apps\/./.test(PAGE_PATHS[pageId] ?? "");
}

export function isGamePage(pageId) {
  return /^\/games\/./.test(PAGE_PATHS[pageId] ?? "");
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
