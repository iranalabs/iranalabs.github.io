export const DESK_APP_ICON = {
  source: "public/assets/irana-desk-icon.png",
  name: "irana-desk-icon",
  dimensions: { width: 1024, height: 1024 },
  widths: [128, 400],
};

export const DESK_APP_ICON_SIZES = "(max-width: 620px) 170px, 195px";

export const deskCatalog = {
  kicker: "Remote desktop for iPhone and iPad",
  title: "iRana Desk",
  description:
    "See and control your Mac from your iPhone or iPad, at home or anywhere through Tailscale. No account, no relay server, no ads. Also connects to Linux, Windows and other VNC computers.",
  meta: "Coming soon",
};

export const deskPage = {
  eyebrow: "Remote desktop for iPhone and iPad",
  title: ["Your Mac,", "in your pocket."],
  lead:
    "iRana Desk connects to the Screen Sharing built into macOS. See your Mac's screen, click, type and copy text across, from your iPhone or iPad. It also connects to Linux, Windows and other computers running a VNC server.",
  comingSoon: "Coming soon to the App Store",
  appIconAlt: "iRana Desk app icon",
  exploreProduct: "Explore iRana Desk",
  supportLink: "Get support",
  privacyLink: "Read the privacy policy",
  appDetailsLabel: "App details",
  pills: ["iOS/iPadOS 17+", "iPhone and iPad", "Macs and VNC servers"],
  featuresEyebrow: "What it does",
  featuresHeading: "Made for touch, built for your Mac.",
  featuresLead:
    "Desk connects straight to your computers. There is no account to create and no server of ours in between.",
  features: [
    {
      title: "Sign in with your Mac account",
      text: "Use the user name and password of an account on the Mac, as the Mac's own Screen Sharing does. A VNC password works too.",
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
    text: "Install Tailscale, a free private network for your own devices, on the Mac and on your iPhone or iPad. Then add the Mac by its Tailscale name.",
    linkText: "See how to set it up",
  },
  privacyHeading: "Your screen stays between your devices",
  privacyText:
    "Desk has no account, no ads and no relay server. Passwords are kept in your device's Keychain. Usage data is shared only if you turn it on.",
  privacyCalloutLink: "Read how iRana Desk handles data",
};
