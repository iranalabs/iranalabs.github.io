import { narrowGallerySizes } from "./screenshots.mjs";
import { localizePage } from "./lens.mjs";
import { translations } from "./translations/index.mjs";

export const IDPHOTO_APP_ICON = {
  source: "public/assets/irana-idphoto-icon.png",
  name: "irana-idphoto-icon",
  dimensions: { width: 1024, height: 1024 },
  widths: [128, 400],
};

export const IDPHOTO_APP_ICON_SIZES = "(max-width: 620px) 170px, 195px";

// Framed App Store screenshots, copied from AppStore in the iRana ID Photo
// repository.
const IDPHOTO_SCREENSHOT_NAMES = [
  "01-result",
  "02-check",
  "03-background",
  "04-sizes",
  "05-print",
  "06-home",
];

// English only for now: the translated screenshots show version 1.1. When it is
// live, add its languages here and map each site locale to its screenshot folder,
// such as "es-419": "es".
const screenshotLanguages = ["en"];
const languageForLocale = {};

export function idphotoScreenshotLocale(locale = "en") {
  return languageForLocale[locale] ?? "en";
}

const screenshotPlatforms = {
  iphone: { width: 1320, height: 2868 },
  ipad: { width: 2064, height: 2752 },
};

export const IDPHOTO_SCREENSHOTS = Object.fromEntries(
  screenshotLanguages.flatMap((language) =>
    Object.entries(screenshotPlatforms).flatMap(([platform, dimensions]) =>
      IDPHOTO_SCREENSHOT_NAMES.map((name) => [
        `${language}-${platform}-${name}`,
        {
          source: `image-sources/idphoto/screenshots/${language}/${platform}/${name}.jpg`,
          ...dimensions,
          widths: [320, 600, 840, 1200],
          sizes: narrowGallerySizes,
        },
      ]),
    ),
  ),
);

export function idphotoScreenshot(shotId, locale = "en") {
  const id = `${idphotoScreenshotLocale(locale)}-${shotId}`;
  return { id, config: IDPHOTO_SCREENSHOTS[id] };
}

const screenshots = (platform, device) =>
  [
    ["01-result", `iRana ID Photo on ${device} showing a finished 35 by 45 mm photo with buttons to save, share or print it`, "Save, share or print in a few taps."],
    ["02-check", `iRana ID Photo on ${device} showing the result of the photo check`, "Checks for common mistakes."],
    ["03-background", `iRana ID Photo on ${device} with a white background chosen for the photo`, "A plain background, for offices that accept edited photos."],
    ["04-sizes", `iRana ID Photo on ${device} listing passport and visa sizes by country`, "Sized for your document."],
    ["05-print", `iRana ID Photo on ${device} showing a print sheet with eight photos`, "Print a sheet at the right size."],
    ["06-home", `iRana ID Photo on ${device} showing the home screen with Take a photo and Choose a photo`, "No account. Photos stay on your device."],
  ].map(([name, alt, caption]) => ({ id: `${platform}-${name}`, alt, caption }));

export const idphotoCatalog = {
  kicker: "Photo tool for iPhone and iPad",
  title: "iRana ID Photo",
  description:
    "Make a passport, visa or ID photo at home. The app checks your photo, sizes it for your document and lays it out for printing. No account, and your photos are never uploaded.",
  meta: "Passport and ID photos",
};

// Describes the version that is live on the App Store.
export const idphotoPage = {
  eyebrow: "Passport, visa and ID photos",
  title: ["ID photos,", "made at home."],
  lead:
    "Take a photo or pick one you have, then choose your document. iRana ID Photo checks it for common mistakes, crops it to the right size and lays it out for printing, all on your iPhone or iPad.",
  downloadBadgeAlt: "Download iRana ID Photo on the App Store",
  socialImageAlt: "iRana ID Photo: ID photos, made at home. A finished photo and the list of document sizes on iPhone.",
  appIconAlt: "iRana ID Photo app icon",
  exploreProduct: "Explore iRana ID Photo",
  supportLink: "Get support",
  privacyLink: "Read the privacy policy",
  appDetailsLabel: "App details",
  pills: ["iOS/iPadOS 16.4+", "iPhone and iPad", "No account", "Free to download"],
  platformTabsLabel: "Choose screenshot platform",
  platforms: [
    {
      id: "iphone",
      label: "iPhone",
      eyebrow: "On iPhone",
      heading: "From photo to print, step by step.",
      lead: "The app shows what it can fix for you and what needs a new photo, then takes you through light, background and outfit.",
      screenshots: screenshots("iphone", "iPhone"),
    },
    {
      id: "ipad",
      label: "iPad",
      eyebrow: "On iPad",
      heading: "A closer look on a bigger screen.",
      lead: "The same steps on iPad, with more room to check the details before you save or print.",
      screenshots: screenshots("ipad", "iPad"),
    },
  ],
  artNote: "The person in these screenshots is AI-generated, not a real person.",
  featuresEyebrow: "What it does",
  featuresHeading: "Fewer trips to the photo shop.",
  featuresLead:
    "Every step helps you avoid the usual mistakes, from the first shot to the printed sheet.",
  features: [
    {
      title: "A camera that guides you",
      text: "Move closer, look straight, find more light: the camera tells you what to change, then counts down and takes the photo.",
    },
    {
      title: "Checks for common mistakes",
      text: "Head size, tilt, eyes, glasses, light, shadows and background. You see what the app can fix and what needs a new photo.",
    },
    {
      title: "Print at the right size",
      text: "Lay out a sheet on 4 × 6 in, 5 × 7 in, A4 or Letter paper, then print it or share it as a PDF.",
    },
    {
      title: "Background and light",
      text: "Where edited photos are allowed, choose a plain background, tidy the edges with a brush, and adjust brightness and contrast.",
    },
    {
      title: "Digital outfits",
      text: "Try a suit or another outfit where the rules allow it. For passports and visas, your own clothes are safest.",
    },
    {
      title: "In five languages",
      text: "Use the app in English, Spanish, Portuguese (Brazil), French or Arabic.",
    },
  ],
  sizesEyebrow: "Sizes",
  sizesHeading: "Ready for your document.",
  sizesLead:
    "Pick a document and the app uses its size. Rules can change, so compare them with the official ones before you apply.",
  sizes: [
    {
      title: "Passports, visas and ID",
      text: "US passport, visa and DV lottery. UK, Canada, Australia, India and Pakistan passports. Schengen and China visas, India e-Visa and India OCI card.",
    },
    {
      title: "Common and custom sizes",
      text: "2 × 2 in, 35 × 45 mm, 30 × 40 mm and 40 × 60 mm, or enter your own width and height for a badge, a membership card or anything else.",
    },
  ],
  rulesEyebrow: "Before you apply",
  rulesHeading: "The official rules come first.",
  rulesLead:
    "The app helps you avoid common mistakes. It cannot promise that a photo will be accepted.",
  rules: [
    {
      title: "Not connected to any government",
      text: "iRana ID Photo is an independent app. The issuing authority decides whether a photo is accepted, so always check its rules before you apply.",
    },
    {
      title: "Some offices want unedited photos",
      text: "This includes US, UK, Canadian and Australian passports. The app sharpens every photo it saves, so for a US or UK passport use it only to check, then send the original photo. Canada does not accept photos taken at home, and Australia advises against using an app. A real plain wall and your own clothes are safest.",
    },
  ],
  privacyHeading: "Your photos stay on your device",
  privacyText:
    "Photos are checked and edited on your iPhone or iPad and are never uploaded. There is no account and there are no ads. The app can share anonymous usage data, never your photos, and you can turn that off in Settings. Separately, Google’s face detection sends Google technical data about how it runs, never your photos; this cannot be turned off in the app.",
  privacyCalloutLink: "Read how iRana ID Photo handles data",
};

export function getIdphoto(locale = "en") {
  if (locale === "en") return { catalog: idphotoCatalog, page: idphotoPage };
  const translated = translations[locale]?.idphoto;
  if (!translated) throw new Error(`Missing iRana ID Photo translation for ${locale}`);
  return { catalog: translated.catalog, page: localizePage(idphotoPage, translated) };
}
