import { narrowGallerySizes, wideGallerySizes } from "./screenshots.mjs";

const icon = {
  source: "public/assets/good-first-icon.png",
  name: "good-first-icon",
  dimensions: { width: 1024, height: 1024 },
  widths: [128, 400],
};

// Framed App Store screenshots, copied from AppStore in the Good First
// repository.
const screenshotPlatforms = {
  iphone: {
    width: 1320,
    height: 2868,
    widths: [320, 600, 840, 1200],
    sizes: narrowGallerySizes,
    names: ["01-lock", "02-today", "03-walk", "04-study", "05-own"],
  },
  ipad: {
    width: 2752,
    height: 2064,
    widths: [320, 600, 840, 1200, 1800],
    sizes: wideGallerySizes,
    names: ["01-today", "02-earn", "03-study", "04-settings"],
  },
};

const screenshots = Object.fromEntries(
  Object.entries(screenshotPlatforms).flatMap(([platform, { names, ...config }]) =>
    names.map((name) => [
      `${platform}-${name}`,
      { source: `image-sources/goodfirst/screenshots/${platform}/${name}.jpg`, ...config },
    ]),
  ),
);

const catalog = {
  kicker: "Screen time app for iPhone and iPad",
  title: "Good First",
  description:
    "Keep the apps that pull you in locked until you earn time for them. Walk, study, read or do something of your own first. No account and no ads.",
  meta: "Earn your screen time",
};

const page = {
  eyebrow: "Earn your screen time",
  title: ["Do something good first,", "then scroll."],
  lead:
    "Choose the apps that pull you in and Good First keeps them locked. Walk, study, read or do something of your own to earn minutes, then spend them on your apps.",
  comingSoon: "Coming soon to the App Store",
  downloadBadgeAlt: "Download Good First on the App Store",
  socialImageAlt: "Good First: do good first, then scroll. The minutes you earned and a walk on iPhone.",
  appIconAlt: "Good First app icon",
  exploreProduct: "Explore Good First",
  supportLink: "Get support",
  privacyLink: "Read the privacy policy",
  appDetailsLabel: "App details",
  pills: ["iOS/iPadOS 16.4+", "iPhone and iPad", "Free", "No account"],
  platformTabsLabel: "Choose screenshot platform",
  platforms: [
    {
      id: "iphone",
      label: "iPhone",
      eyebrow: "On iPhone",
      heading: "Earn it, then open it.",
      lead: "Your apps stay shut until you have done something worth doing. When the time you spend is up, they lock again.",
      screenshots: [
        {
          id: "iphone-01-lock",
          alt: "The Good First lock screen on iPhone over a locked app, with an Earn minutes button",
          caption: "Locked until you earn it.",
        },
        {
          id: "iphone-02-today",
          alt: "Good First on iPhone showing 45 minutes to spend and a list of ways to earn more",
          caption: "See the minutes you can spend.",
        },
        {
          id: "iphone-03-walk",
          alt: "Good First on iPhone showing 6,240 steps today and 60 minutes earned",
          caption: "10 minutes for every 1,000 steps.",
        },
        {
          id: "iphone-04-study",
          alt: "Good First on iPhone with a 25-minute study session running",
          caption: "A 25-minute focus session earns 15.",
        },
        {
          id: "iphone-05-own",
          alt: "Good First on iPhone adding a cycling activity with an icon and a session length",
          caption: "Add what matters to you.",
        },
      ],
    },
    {
      id: "ipad",
      label: "iPad",
      eyebrow: "On iPad",
      heading: "Room for the whole day.",
      lead: "Good First fills the iPad screen, with your minutes and your activities side by side. Each device keeps its own minutes. Walking counts the steps from your iPhone, through Apple Health.",
      screenshots: [
        {
          id: "ipad-01-today",
          alt: "Good First on iPad showing the minutes to spend next to the list of activities",
          caption: "Your minutes and activities together.",
        },
        {
          id: "ipad-02-earn",
          alt: "Good First on iPad listing walk, study, read, workout and own activities",
          caption: "Pick your good thing.",
        },
        {
          id: "ipad-03-study",
          alt: "Good First on iPad with a 25-minute study session running",
          caption: "Study now, scroll later.",
        },
        {
          id: "ipad-04-settings",
          alt: "Good First on iPad showing five color themes and the light and dark setting",
          caption: "Five colors, in light or dark.",
        },
      ],
    },
  ],
  featuresEyebrow: "What it does",
  featuresHeading: "Good things come first.",
  featuresLead: "You decide what is locked and what counts. Good First does the math.",
  features: [
    {
      title: "Locks the apps you choose",
      text: "Pick single apps or whole categories. They stay locked until you spend minutes you earned.",
    },
    {
      title: "Walk, study or read",
      text: "Get 10 minutes for every 1,000 steps, 15 for a 25-minute study session and 10 for every 15 minutes of reading.",
    },
    {
      title: "Add your own",
      text: "Football, a workout, time with your kids. Give it a name and an icon, and every 15 minutes you do earns 10.",
    },
    {
      title: "Works with Apple Health",
      text: "With your permission, steps and workouts count too, including those from an Apple Watch.",
    },
    {
      title: "Locks again by itself",
      text: "When the time you spent is up, your apps close again, even if Good First is not open.",
    },
    {
      title: "An emergency unlock",
      text: "Need an app right now? Open your apps for 5 minutes, once a day.",
    },
  ],
  privacyHeading: "Your apps are your business",
  privacyText:
    "Apple never tells us which apps you lock. Your steps, workouts and minutes stay on your device. There is no account and there are no ads. The app can share anonymous usage data, and that is your choice.",
  privacyCalloutLink: "Read how Good First handles data",
};

export const goodfirst = {
  colors: "app-goodfirst",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "iOS 16.4+, iPadOS 16.4+",
  icon,
  screenshots,
  screenshotPrefix: "good-first",
  homeScreenshot: "iphone-02-today",
  socialImage: "/assets/social/og-image-good-first.jpg",
  supportPage: "goodFirstSupport",
  privacyPage: "goodFirstPrivacy",
  catalog,
  page,
};
