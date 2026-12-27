import { narrowGallerySizes } from "./screenshots.mjs";
import { localizePage } from "./lens.mjs";
import { quayTranslations } from "./translations/quay.mjs";

export const QUAY_APP_ICON = {
  source: "public/assets/harbor-glow-icon.png",
  name: "harbor-glow-icon",
  dimensions: { width: 1024, height: 1024 },
  widths: [128, 400],
};

export const QUAY_APP_ICON_SIZES = "(max-width: 620px) 170px, 195px";

// App Store screenshots, copied from AppStore/screenshots in the game's
// repository. The game is in English only, so every language shows these.
export const QUAY_SCREENSHOT_NAMES = [
  "01-town",
  "02-mural",
  "03-lanterns",
  "04-fair",
  "05-market",
  "06-evening",
];

const screenshotPlatforms = {
  iphone: { width: 1320, height: 2868 },
  ipad: { width: 2064, height: 2752 },
};

export const QUAY_SCREENSHOTS = Object.fromEntries(
  Object.entries(screenshotPlatforms).flatMap(([platform, dimensions]) =>
    QUAY_SCREENSHOT_NAMES.map((name) => [
      `${platform}-${name}`,
      {
        source: `image-sources/quay/screenshots/en/${platform}/${name}.jpg`,
        ...dimensions,
        widths: [320, 600, 840, 1200],
        sizes: narrowGallerySizes,
      },
    ]),
  ),
);

const screenshots = (platform, device) =>
  [
    ["01-town", `Harbor Glow on ${device} showing the town map with the lighthouse, the harbor and the places to play`, "One town, and every place in it is somewhere to play."],
    ["02-mural", `Harbor Glow on ${device} showing two paint buckets above an empty leaf shape at the mural wall`, "Mix the right color at the mural wall."],
    ["03-lanterns", `Harbor Glow on ${device} showing a bow aimed at paper lanterns in a field at dusk`, "Light the lanterns with a bow and a steady hand."],
    ["04-fair", `Harbor Glow on ${device} showing a cake layer swinging above a cake at the fair`, "Build the tallest cake at the fair."],
    ["05-market", `Harbor Glow on ${device} showing crates of colorful fish at the market`, "Sort the catch at the market."],
    ["06-evening", `Harbor Glow on ${device} showing the town map in the evening with fireworks over the bay`, "Every star brings the town back a little more."],
  ].map(([name, alt, caption]) => ({ id: `${platform}-${name}`, alt, caption }));

export const quayCatalog = {
  kicker: "Game for iPhone and iPad",
  title: "Harbor Glow",
  description:
    "A small town by the sea has gone quiet. Earn stars at nine places around town and watch it wake up: the lamps come on, the lighthouse shines and the boats return. No ads, nothing to buy.",
  meta: "A seaside town to bring back to life",
};

export const quayPage = {
  eyebrow: "A game for iPhone and iPad",
  title: ["A seaside town,", "back to life."],
  lead:
    "Harbor Glow has gone quiet. Help out at nine places around town, earn stars, and watch the lamps come on, the lighthouse shine and the boats come home.",
  downloadBadgeAlt: "Download Harbor Glow on the App Store",
  appIconAlt: "Harbor Glow app icon",
  exploreProduct: "Explore Harbor Glow",
  supportLink: "Get support",
  privacyLink: "Read the privacy policy",
  appDetailsLabel: "Game details",
  pills: ["iPhone and iPad", "No ads, nothing to buy", "Plays offline"],
  platformTabsLabel: "Choose screenshot platform",
  platforms: [
    {
      id: "iphone",
      label: "iPhone",
      eyebrow: "On iPhone",
      heading: "A town that fits in your pocket.",
      lead: "The town map is the home screen. Tap a place to play there, and watch the map change as your stars add up.",
      screenshots: screenshots("iphone", "iPhone"),
    },
    {
      id: "ipad",
      label: "iPad",
      eyebrow: "On iPad",
      heading: "The same town on a bigger screen.",
      lead: "Harbor Glow plays upright on iPad, with the same places and the same progress.",
      screenshots: screenshots("ipad", "iPad"),
    },
  ],
  featuresEyebrow: "What you do in town",
  featuresHeading: "One town, nine places to play.",
  featuresLead:
    "Each place is a different kind of play, and every star you earn counts toward the same town.",
  features: [
    {
      title: "One goal for the whole town",
      text: "Stars from every place go into one total. It lights the street lamps and the lighthouse, brings the fishing boats back, and opens new places one by one.",
    },
    {
      title: "Mural wall",
      text: "Pour paint from the buckets in the right parts to match the color the mural needs.",
    },
    {
      title: "Lantern field",
      text: "Draw the bow, allow for the wind, and light the paper lanterns near and far.",
    },
    {
      title: "The fair",
      text: "Drop each cake layer at the right moment and build as high as you can without it leaning over.",
    },
    {
      title: "Six more places",
      text: "Load the ferry, untangle the ropes in the harbor, cut fruit down in the orchard, plant the garden, sort the catch at the market and clear the way downtown.",
    },
    {
      title: "Play at your own pace",
      text: "More than 280 levels. Hints come back by themselves after a few minutes, and there is nothing to buy.",
    },
  ],
  privacyHeading: "No account, no ads",
  privacyText:
    "Harbor Glow has no account, no ads and no tracking. Your progress is saved on your device only, and the game works without the internet. Anonymous usage data is optional, and you can turn it off in Settings.",
  privacyCalloutLink: "Read how Harbor Glow handles data",
};

export function getQuay(locale = "en") {
  if (locale === "en") return { catalog: quayCatalog, page: quayPage };
  const translated = quayTranslations[locale];
  if (!translated) throw new Error(`Missing Harbor Glow translation for ${locale}`);
  return { catalog: translated.catalog, page: localizePage(quayPage, translated) };
}
