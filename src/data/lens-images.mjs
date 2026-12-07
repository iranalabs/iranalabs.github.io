export const LENS_APP_ICON = {
  source: "assets/lens/lens-app-icon.png",
  name: "irana-lens-icon",
  dimensions: { width: 1024, height: 1024 },
  widths: [128, 400],
};

export const LENS_APP_ICON_SIZES = "(max-width: 620px) 170px, 195px";

const screenshotSizes =
  "(max-width: 620px) calc(100vw - 48px), (max-width: 800px) calc((100vw - 68px) / 2), 520px";

export const LENS_SCREENSHOTS = {
  "iphone-light": {
    source: "assets/lens/screenshots/iphone-light.png",
    width: 1320,
    height: 2868,
    widths: [320, 600, 840, 1200],
    sizes: screenshotSizes,
  },
  "iphone-dark": {
    source: "assets/lens/screenshots/iphone-dark.png",
    width: 1320,
    height: 2868,
    widths: [320, 600, 840, 1200],
    sizes: screenshotSizes,
  },
  "ipad-light": {
    source: "assets/lens/screenshots/ipad-light.png",
    width: 2064,
    height: 2752,
    widths: [320, 600, 840, 1200],
    sizes: screenshotSizes,
  },
  "ipad-dark": {
    source: "assets/lens/screenshots/ipad-dark.png",
    width: 2064,
    height: 2752,
    widths: [320, 600, 840, 1200],
    sizes: screenshotSizes,
  },
};
