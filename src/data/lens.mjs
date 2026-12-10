export const lensCatalog = {
  kicker: "iPhone and iPad camera companion",
  title: "iRana Lens",
  description:
    "Turn an iPhone or iPad into a live local-network camera for iRana Cams. Preview first, then start a stream.",
  meta: "Local-network camera",
  camsLinkPrefix: "Have a spare iPhone or iPad? Turn it into a camera with",
};

export const lensPage = {
  eyebrow: "iPhone and iPad camera companion",
  title: ["See the view", "before you stream."],
  lead:
    "Turn your iPhone or iPad into a live, local-network camera for iRana Cams. Preview first, then start a stream when you're ready.",
  availability: "Coming soon to the App Store",
  appIconAlt: "iRana Lens app icon",
  supportLink: "Get support",
  privacyLink: "Read the privacy policy",
  appDetailsLabel: "App details",
  pills: ["iOS/iPadOS 17+", "iPhone and iPad", "Works with iRana Cams"],
  exploreProduct: "Explore iRana Lens",
  platformTabsLabel: "Choose screenshot platform",
  featuresEyebrow: "What it does",
  featuresHeading: "A camera companion, ready when you are.",
  featuresLead:
    "Lens works with iRana Cams over Wi-Fi. It does not need an account or a developer-operated cloud relay.",
  features: [
    {
      title: "Preview before streaming",
      text: "Open Lens to see the live camera preview. Start a stream only when you want a viewer to connect.",
    },
    {
      title: "Discover or add manually",
      text: "Use ONVIF discovery from iRana Cams or enter the ONVIF/RTSP address shown on the Lens dashboard.",
    },
    {
      title: "Choose your stream",
      text: "Configure main and sub profiles with H.264 or H.265, resolution, and frame rate. Optional mono AAC audio is off by default.",
    },
    {
      title: "Keep control on-device",
      text: "No account is required. The streaming password is stored in the device Keychain, and video is sent to viewers on your local network.",
    },
  ],
  platforms: [
    {
      id: "iphone",
      label: "iOS",
      eyebrow: "On iPhone",
      heading: "A live camera in your pocket.",
      lead: "See the live camera view on iPhone, then start a local-network stream when you want iRana Cams to connect.",
      screenshots: [
        {
          id: "iphone-light",
          alt: "iPhone screenshot artwork showing the Lens live preview and Start Streaming button",
          caption: "See the preview before you start streaming.",
        },
        {
          id: "iphone-dark",
          alt: "Dark appearance screenshot artwork showing the Lens camera dashboard",
          caption: "Choose an appearance that suits you.",
        },
      ],
    },
    {
      id: "ipad",
      label: "iPad",
      eyebrow: "On iPad",
      heading: "A bigger screen for your camera.",
      lead: "Use an iPad as a dedicated camera and stream to iRana Cams over your local Wi-Fi.",
      screenshots: [
        {
          id: "ipad-light",
          alt: "iPad screenshot artwork showing the Lens camera dashboard",
          caption: "Turn an iPad into a local-network camera.",
        },
        {
          id: "ipad-dark",
          alt: "iPad screenshot artwork in dark appearance",
          caption: "Choose an appearance that suits you.",
        },
      ],
    },
  ],
  artNote:
    "The camera scene in these promotional images is an original illustration. A physical camera view depends on the device and surroundings.",
  privacyHeading: "Your video stays on your network",
  privacyText:
    "Video and optional audio stream directly to compatible viewers on your local network. Lens does not use a developer-operated cloud relay.",
  privacyCalloutLink: "Read how iRana Lens handles data",
};
