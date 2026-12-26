import { narrowGallerySizes } from "./screenshots.mjs";

const icon = {
  source: "public/assets/humnest-icon.png",
  name: "humnest-icon",
  dimensions: { width: 1024, height: 1024 },
  widths: [128, 400],
};

// Framed App Store screenshots, copied from AppStore in the Humnest
// repository.
const screenshotPlatforms = {
  iphone: { width: 1320, height: 2868 },
  ipad: { width: 2064, height: 2752 },
};
const names = ["01-sounds", "02-now-playing", "03-timer", "04-mixes", "05-baby"];

const screenshots = Object.fromEntries(
  Object.entries(screenshotPlatforms).flatMap(([platform, dimensions]) =>
    names.map((name) => [
      `${platform}-${name}`,
      {
        source: `image-sources/humnest/screenshots/${platform}/${name}.jpg`,
        ...dimensions,
        widths: [320, 600, 840, 1200],
        sizes: narrowGallerySizes,
      },
    ]),
  ),
);

const captions = (platform, device) =>
  [
    ["01-sounds", `Humnest on ${device} showing its sounds, with shush, brown noise and fan playing together`, "Tap a sound and it starts."],
    ["02-now-playing", `Humnest on ${device} playing fan, shush and brown noise, each with its own volume slider`, "Mix up to five, each with its own volume."],
    ["03-timer", `Humnest on ${device} showing sleep timer times from 15 minutes to 8 hours, or no limit`, "A timer that fades out gently."],
    ["04-mixes", `Humnest on ${device} listing three saved mixes and the favorite sounds`, "Your mixes, one tap away."],
    ["05-baby", `Humnest on ${device} showing the baby sounds: shush, heartbeat, womb, hair dryer and vacuum`, "Gentle sounds for little ones."],
  ].map(([name, alt, caption]) => ({ id: `${platform}-${name}`, alt, caption }));

const catalog = {
  kicker: "Sound machine for iPhone and iPad",
  title: "Humnest",
  description:
    "White, pink and brown noise, fan, shush and heartbeat for babies and grown-ups. Mix sounds, set a sleep timer and let it fade out. No account and no ads.",
  meta: "Sleep sounds",
};

const page = {
  eyebrow: "Sleep sounds and baby white noise",
  title: ["A sound machine", "in your pocket."],
  lead:
    "Tap a sound and it starts. Tap another and they play together. Humnest loops every sound without a break and keeps playing with the screen locked, for a short nap or a whole night.",
  comingSoon: "Coming soon to the App Store",
  downloadBadgeAlt: "Download Humnest on the App Store",
  socialImageAlt: "Humnest: a sound machine in your pocket. Fan, shush and brown noise playing together on iPhone.",
  appIconAlt: "Humnest app icon",
  exploreProduct: "Explore Humnest",
  supportLink: "Get support",
  privacyLink: "Read the privacy policy",
  appDetailsLabel: "App details",
  pills: ["iOS/iPadOS 17+", "iPhone and iPad", "Free", "No account"],
  platformTabsLabel: "Choose screenshot platform",
  platforms: [
    {
      id: "iphone",
      label: "iPhone",
      eyebrow: "On iPhone",
      heading: "From first tap to fast asleep.",
      lead: "Pick your sounds, set a timer and put the phone down. The dark screen is made for dark bedrooms.",
      screenshots: captions("iphone", "iPhone"),
    },
    {
      id: "ipad",
      label: "iPad",
      eyebrow: "On iPad",
      heading: "Big buttons for dark rooms.",
      lead: "The same sounds and timer on iPad, with large tiles that are easy to hit in the dark.",
      screenshots: captions("ipad", "iPad"),
    },
  ],
  featuresEyebrow: "What it does",
  featuresHeading: "Everything for a calmer night.",
  featuresLead: "Eleven sounds, your own mixes and a timer, with nothing in the way.",
  features: [
    {
      title: "For babies",
      text: "Shush, heartbeat and womb sounds, plus hair dryer and vacuum without the real thing running.",
    },
    {
      title: "For anyone who sleeps better with sound",
      text: "White, pink, brown and green noise, a fan and an airplane cabin.",
    },
    {
      title: "Your own mixes",
      text: "Play up to five sounds together, each with its own volume. Save the mix and play it again with one tap.",
    },
    {
      title: "Sleep timer",
      text: "Pick a time and the sound fades out over the last 30 seconds, or let it play with no limit.",
    },
    {
      title: "Works offline",
      text: "Every sound is in the app, so it also plays in airplane mode.",
    },
    {
      title: "Use it with care",
      text: "Keep the volume low and the device well away from your baby. Humnest is not a medical device and does not monitor your baby.",
    },
  ],
  privacyHeading: "Your mixes stay on your device",
  privacyText:
    "Humnest has no account and does not use the microphone. Anonymous usage data is shared only if the switch is on when you continue on first launch, and you can turn it off at any time in Settings.",
  privacyCalloutLink: "Read how Humnest handles data",
};

export const humnest = {
  colors: "app-humnest",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "iOS 17+, iPadOS 17+",
  icon,
  screenshots,
  screenshotPrefix: "humnest",
  homeScreenshot: "iphone-01-sounds",
  socialImage: "/assets/social/og-image-humnest.jpg",
  supportPage: "humnestSupport",
  privacyPage: "humnestPrivacy",
  catalog,
  page,
};
