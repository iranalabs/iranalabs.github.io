import { translations } from "./translations/index.mjs";

export const lensCatalog = {
  kicker: "iPhone and iPad camera companion",
  title: "iRana Lens",
  description:
    "Turn an iPhone or iPad into a live local-network camera for iRana Cams. Add it with a 6-digit code, with no address to type.",
  meta: "Local-network camera",
  // {lens} becomes a link to the iRana Lens page.
  camsLink: "Have a spare iPhone or iPad? Turn it into a camera with {lens}.",
};

const screenshots = (platform, device) =>
  [
    ["01-live-camera", `Lens on ${device} streaming a backyard view with a LIVE badge and one viewer`, "Stream live video over your Wi-Fi."],
    ["02-add-with-a-code", `Lens on ${device} asking to allow a viewer after matching a six-digit code`, "Add it in seconds: match the code and tap Allow."],
    ["03-streaming-starts", `Lens on ${device} confirming it was added and streaming started`, "Allow once, then watch right away."],
    ["04-onvif-rtsp", `Lens on ${device} in dark appearance while streaming`, "Works with other camera apps over ONVIF and RTSP."],
    ["05-simple-settings", `Lens settings on ${device} for camera name, streaming and security`, "Simple settings, applied instantly."],
    ["06-stream-quality", `Lens video settings on ${device} for main and sub streams`, "H.264 or H.265, up to 1080p at 30 fps."],
  ].map(([name, alt, caption]) => ({ id: `${platform}-${name}`, alt, caption }));

export const lensPage = {
  eyebrow: "iPhone and iPad camera companion",
  title: ["See the view", "before you stream."],
  lead:
    "iRana Lens turns your iPhone or iPad into a live, local-network camera for iRana Cams, our app for watching your cameras. Add it there, match a 6-digit code, tap Allow, and the stream starts.",
  downloadBadgeAlt: "Download iRana Lens on the App Store",
  socialImageAlt: "iRana Lens: turn an iPhone or iPad into a live camera for iRana Cams.",
  appIconAlt: "iRana Lens app icon",
  supportLink: "Get support",
  privacyLink: "Read the privacy policy",
  appDetailsLabel: "App details",
  pills: ["iOS/iPadOS 17+", "iPhone and iPad", "Works with iRana Cams", "Free to download", "App in English"],
  exploreProduct: "Explore iRana Lens",
  platformTabsLabel: "Choose screenshot platform",
  featuresEyebrow: "What it does",
  featuresHeading: "A camera companion, ready when you are.",
  featuresLead:
    "Lens works with iRana Cams over Wi-Fi. It does not need an account or a developer-operated cloud relay.",
  features: [
    {
      title: "Add it with a code",
      text: "Lens shows up in iRana Cams on the same Wi-Fi. Check that both screens show the same 6-digit code and tap Allow. There are no addresses or passwords to type.",
    },
    {
      title: "Standard ONVIF and RTSP",
      text: "Lens also works with compatible camera apps, NVRs, and VLC, with a short setup.",
    },
    {
      title: "Choose your stream",
      text: "Configure main and sub profiles with H.264 or H.265, resolution, and frame rate. Changes apply right away. Optional mono AAC audio is off by default.",
    },
    {
      title: "Back on its own",
      text: "If Wi-Fi drops, Lens starts streaming again when it returns, and the camera and microphone recover after interruptions.",
    },
    {
      title: "Make it yours",
      text: "Lens names itself after your device, and you can rename it. Choose light or dark appearance and an accent color, or start streaming as soon as Lens opens.",
    },
    {
      title: "Keep control on-device",
      text: "No account is required. The streaming password is stored in the device Keychain, and video is sent to viewer apps on your local network.",
    },
  ],
  platforms: [
    {
      id: "iphone",
      label: "iPhone",
      eyebrow: "On iPhone",
      heading: "A live camera in your pocket.",
      lead: "See the live camera view on iPhone. Allow iRana Cams once and it starts streaming over your local network.",
      screenshots: screenshots("iphone", "iPhone"),
    },
    {
      id: "ipad",
      label: "iPad",
      eyebrow: "On iPad",
      heading: "A bigger screen for your camera.",
      lead: "Use an iPad as a dedicated camera and stream to iRana Cams over your local Wi-Fi.",
      screenshots: screenshots("ipad", "iPad"),
    },
  ],
  artNote: "The camera view in these screenshots is a sample picture.",
  connectEyebrow: "Two ways to watch",
  connectHeading: "Works like a standard IP camera.",
  connectLead:
    "Lens streams over ONVIF and RTSP, so it can sit alongside your other IP cameras. Keep Lens open on the camera device while you watch.",
  connectCams: {
    title: "iRana Cams: seamless",
    text: "Lens shows up in iRana Cams on the same Wi-Fi. Match the 6-digit code, tap Allow, and the stream starts. Nothing to type.",
  },
  connectOther: {
    title: "Other apps and NVRs: some setup",
    text: "Start streaming in Lens, then add it to a compatible app or NVR with the ONVIF or RTSP address, username, and password shown in Lens.",
    linkText: "See how to set it up",
  },
  privacyHeading: "Your video stays on your network",
  privacyText:
    "Video and optional audio stream directly to compatible viewers on your local network. Lens does not use a developer-operated cloud relay. Usage data is shared only if you turn it on.",
  privacyCalloutLink: "Read how iRana Lens handles data",
  // {cams} becomes a link to the iRana Cams page.
  worksWithCams: "Lens works with {cams}.",
};

// Translations supply the text only. Platform ids, device names and
// screenshot ids come from the English page so the galleries cannot drift.
export function localizePage(basePage, translated) {
  return {
    ...translated.page,
    platforms: basePage.platforms.map((base, index) => ({
      ...translated.page.platforms[index],
      id: base.id,
      label: base.label,
      screenshots: base.screenshots.map((shot, shotIndex) => {
        const name = shot.id.slice(base.id.length + 1);
        const [alt, caption] =
          (base.id === "ipad" && translated.ipadShots?.[name]) || translated.shots[shotIndex];
        return { id: shot.id, alt: alt.replace("{device}", base.label), caption };
      }),
    })),
  };
}

export function getLens(locale = "en") {
  if (locale === "en") return { catalog: lensCatalog, page: lensPage };
  const translated = translations[locale]?.lens;
  if (!translated) throw new Error(`Missing iRana Lens translation for ${locale}`);
  return { catalog: translated.catalog, page: localizePage(lensPage, translated) };
}
