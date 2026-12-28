import { goodfirst } from "./goodfirst.mjs";
import { humnest } from "./humnest.mjs";
import { solarpeek } from "./solarpeek.mjs";
import { APP_STORE_URLS, availableLocalesForPage } from "./site-config.mjs";

// Apps that share the NewAppPage layout, by page ID. Each one is in English only
// for now, and its page and cards say "Coming soon" until its App Store link is
// added to APP_STORE_URLS under the same ID.
export const NEW_APPS = { goodFirst: goodfirst, humnest, solarPeek: solarpeek };

export const NEW_APP_ICON_SIZES = "(max-width: 620px) 170px, 195px";

export function isReleased(pageId) {
  return Boolean(APP_STORE_URLS[pageId]);
}

export function newAppsForLocale(locale) {
  return Object.entries(NEW_APPS)
    .filter(([pageId]) => availableLocalesForPage(pageId).some(({ code }) => code === locale))
    .map(([pageId, app]) => ({
      pageId,
      ...app,
      cardMeta: isReleased(pageId) ? app.catalog.meta : "Coming soon",
    }));
}
