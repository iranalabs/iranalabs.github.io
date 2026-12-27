import { narrowGallerySizes } from "./screenshots.mjs";
import { localizePage } from "./lens.mjs";
import { translations } from "./translations/index.mjs";

export const DESK_APP_ICON = {
  source: "public/assets/irana-desk-icon.png",
  name: "irana-desk-icon",
  dimensions: { width: 1024, height: 1024 },
  widths: [128, 400],
};

export const DESK_APP_ICON_SIZES = "(max-width: 620px) 170px, 195px";

// Framed App Store screenshots, copied from AppStore/screenshots-2026-12 in
// the iRana Desk repository.
const DESK_SCREENSHOT_NAMES = [
  "01-session",
  "02-computers",
  "03-menu",
  "04-nearby",
  "05-onboarding",
];

const screenshotPlatforms = {
  iphone: { width: 1320, height: 2868 },
  ipad: { width: 2064, height: 2752 },
};

export const DESK_SCREENSHOTS = Object.fromEntries(
  Object.entries(screenshotPlatforms).flatMap(([platform, dimensions]) =>
    DESK_SCREENSHOT_NAMES.map((name) => [
      `${platform}-${name}`,
      {
        source: `image-sources/desk/screenshots/${platform}/${name}.jpg`,
        ...dimensions,
        widths: [320, 600, 840, 1200],
        sizes: narrowGallerySizes,
      },
    ]),
  ),
);

// The iPad session picture shows a zoomed-in Mac, not the whole screen.
const IPAD_SHOTS = {
  "01-session": ["iRana Desk on iPad zoomed in on a document on a Mac desktop", "Zoom in and work on your Mac."],
};

const screenshots = (platform, device) =>
  [
    ["01-session", `iRana Desk on ${device} showing a Mac desktop with a document and a chart`, "See and control the whole screen."],
    ["02-computers", `iRana Desk on ${device} listing saved computers with a preview of each screen`, "All your Macs, one tap away."],
    ["03-menu", `iRana Desk on ${device} with the floating session menu open over a Mac desktop`, "Every control in one menu."],
    ["04-nearby", `iRana Desk on ${device} listing Macs found on the local network`, "Finds the Macs on your Wi-Fi."],
    ["05-onboarding", `iRana Desk on ${device} explaining that it needs no account, relay or ads`, "No account. No relay. No ads."],
  ].map(([name, alt, caption]) => ({
    id: `${platform}-${name}`,
    alt: (platform === "ipad" && IPAD_SHOTS[name]?.[0]) || alt,
    caption: (platform === "ipad" && IPAD_SHOTS[name]?.[1]) || caption,
  }));

export const deskCatalog = {
  kicker: "Remote desktop for iPhone and iPad",
  title: "iRana Desk",
  description:
    "See and control your Mac from your iPhone or iPad, at home or anywhere through Tailscale. No account, no relay server, no ads. Also connects to Linux, Windows and other VNC computers.",
  meta: "Remote desktop for Mac",
};

export const deskPage = {
  eyebrow: "Remote desktop for iPhone and iPad",
  title: ["Your Mac,", "in your pocket."],
  lead:
    "iRana Desk connects to the Screen Sharing built into macOS. See your Mac’s screen, click, type and copy text across, from your iPhone or iPad. It also connects to Linux, Windows and other computers running a VNC server.",
  downloadBadgeAlt: "Download iRana Desk on the App Store",
  socialImageAlt: "iRana Desk: Your Mac, in your pocket. The list of saved Macs and nearby Macs on iPhone.",
  appIconAlt: "iRana Desk app icon",
  exploreProduct: "Explore iRana Desk",
  supportLink: "Get support",
  privacyLink: "Read the privacy policy",
  appDetailsLabel: "App details",
  pills: ["iOS/iPadOS 17+", "iPhone and iPad", "Macs and VNC servers", "Free to download", "App in 11 languages"],
  platformTabsLabel: "Choose screenshot platform",
  platforms: [
    {
      id: "iphone",
      label: "iPhone",
      eyebrow: "On iPhone",
      heading: "Your Mac, right in your hand.",
      lead: "Turn your iPhone sideways for the whole screen, with a trackpad, a keyboard with Mac keys and the clipboard.",
      screenshots: screenshots("iphone", "iPhone"),
    },
    {
      id: "ipad",
      label: "iPad",
      eyebrow: "On iPad",
      heading: "A big screen for your Mac.",
      lead: "Use touch, or a keyboard, mouse or trackpad on iPad, to work on your Mac from the couch or the road.",
      screenshots: screenshots("ipad", "iPad"),
    },
  ],
  artNote: "The desktops and computers in these screenshots are samples.",
  featuresEyebrow: "What it does",
  featuresHeading: "Made for touch, built for your Mac.",
  featuresLead:
    "Desk connects straight to your computers. There is no account to create and no server of ours in between.",
  features: [
    {
      title: "Sign in with your Mac account",
      text: "Use the user name and password of an account on the Mac, as the Mac’s own Screen Sharing does. A VNC password works too.",
    },
    {
      title: "Find Macs nearby",
      text: "Macs with Screen Sharing on show up under Nearby on the same network. Add any other computer by its name or address.",
    },
    {
      title: "Trackpad or direct touch",
      text: "Move the pointer like a laptop trackpad, or click where you tap. Pinch to zoom, drag with two fingers to scroll, and touch and hold to right-click.",
    },
    {
      title: "A keyboard with Mac keys",
      text: "Control, Option, Shift and Command stay down for the next key, with Esc, Tab, arrows and function keys one tap away. A three-finger tap shows the keyboard.",
    },
    {
      title: "Clipboard both ways",
      text: "Copy text on the Mac and paste it on your device, or the other way round. On other computers, Type the clipboard types it in for you.",
    },
    {
      title: "iPad keyboard and trackpad",
      text: "Use a hardware keyboard, mouse or trackpad on iPad, with hover, buttons and smooth scrolling.",
    },
    {
      title: "Your computers on every device",
      text: "Saved computers and their passwords can sync between your iPhone and iPad through your own iCloud. Connect from a widget, Control Center, Shortcuts or Siri.",
    },
    {
      title: "See how you’re protected",
      text: "A lock beside each computer shows how the connection is protected: with TLS, through SSH, by Tailscale, or not at all. If a computer’s identity changes, Desk stops and tells you before a password is sent.",
    },
    {
      title: "iRana Desk Pro",
      text: "A one-time purchase, with no subscription. Keep several computers open, use an external display, copy pictures and styled text to and from a Mac, choose your own keyboard bar, and connect through SSH. Everything else stays free.",
    },
  ],
  connectEyebrow: "Two ways to connect",
  connectHeading: "At home, or anywhere.",
  connectLead:
    "Desk talks to your computers directly. It never routes your screen through a server of ours.",
  connectHome: {
    title: "On your home network",
    text: "Turn on Screen Sharing on the Mac. It appears under Nearby in Desk, and you sign in with your Mac account.",
  },
  connectAway: {
    title: "Away from home, with Tailscale",
    text: "Install Tailscale, a private network for your own devices that is free for personal use, on the Mac and on your iPhone or iPad. Then add the Mac by its Tailscale name.",
    linkText: "See how to set it up",
  },
  privacyHeading: "Your screen stays between your devices",
  privacyText:
    "Desk has no account, no ads and no relay server. Passwords are kept in the Keychain, and your saved computers can sync between your own devices through iCloud. You choose whether to share anonymous usage data.",
  privacyCalloutLink: "Read how iRana Desk handles data",
};

export function getDesk(locale = "en") {
  if (locale === "en") return { catalog: deskCatalog, page: deskPage };
  const translated = translations[locale]?.desk;
  if (!translated) throw new Error(`Missing iRana Desk translation for ${locale}`);
  return { catalog: translated.catalog, page: localizePage(deskPage, translated) };
}
