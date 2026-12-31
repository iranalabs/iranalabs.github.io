import { narrowGallerySizes, wideGallerySizes } from "./screenshots.mjs";

const icon = {
  source: "public/assets/solar-peek-icon.png",
  name: "solar-peek-icon",
  dimensions: { width: 1024, height: 1024 },
  widths: [128, 400],
};

// App Store screenshots, copied from AppStore in the Solar Peek repository.
const captions = [
  ["01-live", "Solar Peek on iPhone showing live solar, battery, grid and home power with arrows, and a chart of the last 5 minutes", "Your solar, live."],
  ["02-grid-off", "Solar Peek on iPhone showing a red Grid is off message while the home runs on solar and battery", "Know when the grid is off."],
  ["03-today", "Solar Peek on iPhone showing the day's solar, home, battery and grid totals in kilowatt-hours", "Today’s totals, in and out."],
  ["04-inverters", "Solar Peek on iPhone listing two sample inverters, with a Scan Wi-Fi button", "Finds your inverter on Wi-Fi."],
  ["05-promise", "Solar Peek on iPhone showing its promise: the app only reads and never changes a setting", "It only reads."],
];

const ipadCaptions = [
  ["01-live", "Solar Peek on iPad showing live solar, battery, grid and home power beside a chart of the last 5 minutes", "Picture and chart, side by side."],
  ["02-grid-off", "Solar Peek on iPad showing a red Grid is off message above the live picture and the chart", "Know when the grid is off."],
  ["03-today", "Solar Peek on iPad showing the day's totals as a picture with arrows beside six cards", "Today’s totals at a glance."],
  ["04-inverters", "Solar Peek on iPad listing two sample inverters beside the details of the first one", "Every inverter, with its details."],
];

const watchCaptions = [
  ["01-live", "Solar Peek on Apple Watch showing live solar, battery, grid and home power", "Live, on your wrist."],
  ["02-today", "Solar Peek on Apple Watch showing the day's solar, home, battery and grid totals", "Today’s totals."],
];

// Shown until version 1.1 is on the App Store. On release day, set it to "" and
// add iPad and Apple Watch to `kicker` and `pills`.
const NEW_IN_1_1 = "New in version 1.1, arriving soon";
const eyebrow = (text) => (NEW_IN_1_1 ? `${text} · ${NEW_IN_1_1}` : text);
const soon = (text) => (NEW_IN_1_1 ? `${NEW_IN_1_1}. ${text}` : text);

const shots = (platform, list, options) =>
  list.map(([name]) => [
    `${platform}-${name}`,
    { source: `image-sources/solarpeek/screenshots/${platform}/${name}.jpg`, ...options },
  ]);

const screenshots = Object.fromEntries([
  ...shots("iphone", captions, { width: 1320, height: 2868, widths: [320, 600, 840, 1200], sizes: narrowGallerySizes }),
  ...shots("ipad", ipadCaptions, { width: 2752, height: 2064, widths: [320, 600, 840, 1200, 1800], sizes: wideGallerySizes }),
  ...shots("watch", watchCaptions, { width: 416, height: 496, widths: [320, 416], sizes: narrowGallerySizes }),
]);

const catalog = {
  kicker: "Live solar for iPhone",
  title: "Solar Peek: Live Inverter",
  description:
    "See what your solar inverter is doing right now: solar, battery, grid and home, read over your own Wi-Fi about every 5 seconds. Read-only, with no account.",
  meta: "Solar monitor",
};

const page = {
  eyebrow: "Solar Peek: Live Inverter",
  title: ["See your solar", "as it happens."],
  lead:
    "Many inverter apps show numbers that are minutes old. Solar Peek reads your hybrid inverter directly over your home Wi-Fi, about every 5 seconds, so you see what your panels make and your home uses right now.",
  comingSoon: "Coming soon to the App Store",
  downloadBadgeAlt: "Download Solar Peek on the App Store",
  socialImageAlt: "Solar Peek: Live Inverter. See your solar as it happens. Live solar, battery, grid and home power on iPhone.",
  appIconAlt: "Solar Peek app icon",
  exploreProduct: "Explore Solar Peek",
  supportLink: "Get support",
  privacyLink: "Read the privacy policy",
  appDetailsLabel: "App details",
  pills: ["iOS 16.4+", "iPhone", "Free", "Read-only", "No account"],
  platformTabsLabel: "Choose screenshot platform",
  platforms: [
    {
      id: "iphone",
      label: "iPhone",
      eyebrow: "On iPhone",
      heading: "Your whole system in one picture.",
      lead: "Arrows show where the power is going: into the battery, out to the grid or into your home. These pictures use the app’s sample data.",
      screenshots: captions.map(([name, alt, caption]) => ({ id: `iphone-${name}`, alt, caption })),
    },
    {
      id: "ipad",
      label: "iPad",
      eyebrow: eyebrow("On iPad"),
      heading: "Made for the larger screen.",
      lead: "The live picture sits beside the charts, and the list of inverters beside the details, in portrait and landscape. These pictures use the app’s sample data.",
      screenshots: ipadCaptions.map(([name, alt, caption]) => ({ id: `ipad-${name}`, alt, caption })),
    },
    {
      id: "watch",
      label: "Apple Watch",
      eyebrow: eyebrow("On Apple Watch"),
      heading: "Your solar on your wrist.",
      lead: "See live power and today’s totals, and add widgets to your watch face. The watch gets its readings from your iPhone, so keep it nearby and on the inverter’s Wi-Fi. The pictures show sample readings.",
      screenshots: watchCaptions.map(([name, alt, caption]) => ({ id: `watch-${name}`, alt, caption })),
    },
  ],
  featuresEyebrow: "What it does",
  featuresHeading: "Made for homes that watch the grid.",
  featuresLead: "Live numbers, the day’s totals and a clear sign when the power goes.",
  features: [
    {
      title: "Know when the grid goes off",
      text: "While the app is open, a red message tells you the grid is off and since when.",
    },
    {
      title: "Choose your chart",
      text: "Turn the solar, battery, home and grid lines on or off to see just what you need.",
    },
    {
      title: "More than one inverter",
      text: "See them added together or one at a time.",
    },
    {
      title: "Home Screen widget",
      text: "Home use, grid and battery at a glance. Needs iOS 17 and your home Wi-Fi; away from home it shows the last reading and its time.",
    },
    {
      title: "Which inverters work",
      text: "Single-phase hybrid inverters with a SOLARMAN-type Wi-Fi stick that use the Deye register layout. Tested on Inverex Nitrox 5 kW units. You can look around with sample data first.",
    },
    {
      title: "Home, office, farm",
      text: soon("Add more than one place, each with its own inverters. Solar Peek opens on the one whose inverter answers."),
    },
    {
      title: "More widgets",
      text: soon("A medium widget with everything, one for the grid, and widgets for the Lock Screen."),
    },
    {
      title: "On your home Wi-Fi",
      text: "Solar Peek reads the inverter directly, so live data needs the same Wi-Fi and does not work away from home.",
    },
  ],
  privacyHeading: "It only reads, and your readings stay with you",
  privacyText:
    "Solar Peek cannot change a setting on your inverter. Your readings and inverter details stay on your own devices. Anonymous usage data is shared only if the switch is on when you continue on first launch, and you can turn it off at any time in Settings. Solar Peek is not made by or connected with Inverex, Deye, Sunsynk or SOLARMAN.",
  privacyCalloutLink: "Read how Solar Peek handles data",
};

export const solarpeek = {
  colors: "app-solarpeek",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "iOS 16.4+",
  icon,
  screenshots,
  screenshotPrefix: "solar-peek",
  homeScreenshot: "iphone-01-live",
  socialImage: "/assets/social/og-image-solar-peek.jpg",
  supportPage: "solarPeekSupport",
  privacyPage: "solarPeekPrivacy",
  catalog,
  page,
};
