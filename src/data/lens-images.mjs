import { narrowGallerySizes } from "./screenshots.mjs";

export const LENS_APP_ICON = {
  source: "public/assets/irana-lens-icon.png",
  name: "irana-lens-icon",
  dimensions: { width: 1024, height: 1024 },
  widths: [128, 400],
};

export const LENS_APP_ICON_SIZES = "(max-width: 620px) 170px, 195px";

const screenshotSizes = narrowGallerySizes;

export const LENS_SCREENSHOT_NAMES = [
  "01-live-camera",
  "02-add-with-a-code",
  "03-streaming-starts",
  "04-onvif-rtsp",
  "05-simple-settings",
  "06-stream-quality",
];

const platforms = {
  iphone: { width: 1206, height: 2622 },
  ipad: { width: 2064, height: 2752 },
};

export const LENS_SCREENSHOTS = Object.fromEntries(
  Object.entries(platforms).flatMap(([platform, dimensions]) =>
    LENS_SCREENSHOT_NAMES.map((name) => [
      `${platform}-${name}`,
      {
        source: `image-sources/lens/screenshots/${platform}/${name}.jpg`,
        ...dimensions,
        widths: [320, 600, 840, 1200],
        sizes: screenshotSizes,
      },
    ]),
  ),
);
