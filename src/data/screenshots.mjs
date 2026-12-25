export const SCREENSHOT_NAMES = [
  "01-cameras",
  "02-dashboard",
  "03-live-view",
  "04-controls",
  "05-ptz",
];

export const narrowGallerySizes = "(max-width: 620px) calc(100vw - 50px), (max-width: 800px) calc((100vw - 118px) / 2), (max-width: 1160px) calc((100vw - 166px) / 3), 332px";
export const wideGallerySizes = "(max-width: 620px) calc(100vw - 50px), (max-width: 1160px) calc((100vw - 118px) / 2), 521px";

export const SCREENSHOT_PLATFORMS = {
  iphone: {
    width: 1206,
    height: 2622,
    deviceName: "iPhone",
    widths: [320, 600, 840, 1200],
    sizes: narrowGallerySizes,
  },
  ipad: {
    width: 2064,
    height: 2752,
    deviceName: "iPad",
    widths: [320, 600, 840, 1200, 1800],
    sizes: narrowGallerySizes,
  },
  mac: {
    width: 2880,
    height: 1800,
    deviceName: "Mac",
    widths: [320, 600, 840, 1200, 1800],
    sizes: wideGallerySizes,
  },
  tvos: {
    width: 2880,
    height: 1800,
    deviceName: "Apple TV",
    widths: [320, 600, 840, 1200, 1800],
    sizes: wideGallerySizes,
  },
};
