// Composes the 1200 x 630 social previews (the image shown when a link is
// shared) for the studio pages, iRana Cams, iRana Desk, iRana ID Photo, Good
// First, Humnest and Solar Peek, from the app icons and real app screenshots. Run it by
// hand after a source changes: `node scripts/build-social-images.mjs`. The text
// is rendered with the system's Helvetica or Arial. The Lens preview has its own
// script.
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WIDTH = 1200;
const HEIGHT = 630;

// The screen area inside the device frame of each App Store screenshot.
const SCREEN_BOXES = {
  cams: { left: 130, top: 496, width: 946 },
  lens: { left: 150, top: 512, width: 906 },
  desk: { left: 140, top: 584, width: 1040 },
  idphoto: { left: 140, top: 584, width: 1040 },
  goodfirst: { left: 168, top: 578, width: 984 },
  humnest: { left: 150, top: 576, width: 1020 },
  // Plain captures without a frame.
  solarpeek: { left: 0, top: 0, width: 1320 },
};
const shot = (app, file) => ({
  file: path.join(
    root,
    {
      cams: "image-sources/screenshots/iphone",
      idphoto: "image-sources/idphoto/screenshots/en/iphone",
    }[app] ?? `image-sources/${app}/screenshots/iphone`,
    file,
  ),
  box: SCREEN_BOXES[app],
});
const icon = (app) => path.join(root, `public/assets/irana-${app}-icon.png`);

const escapeXml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const mask = (width, height, radius) => ({
  input: Buffer.from(
    `<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" fill="#fff"/></svg>`,
  ),
  blend: "dest-in",
});

// A thin light edge keeps dark icons, like the brand mark, visible on the
// dark background.
const roundedIcon = async (file, size) => {
  const radius = Math.round(size * 0.225);
  const rounded = await sharp(file)
    .resize(size, size)
    .composite([mask(size, size, radius)])
    .png()
    .toBuffer();
  const edge = Buffer.from(
    `<svg width="${size}" height="${size}"><rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" rx="${radius}" fill="none" stroke="#ffffff" stroke-opacity="0.22"/></svg>`,
  );
  return sharp(rounded).composite([{ input: edge }]).png().toBuffer();
};

// A phone body with the screenshot's screen inside it. Phones are tall, so
// they run off the bottom edge of the card; the part below it is cut off.
const phone = async ({ file, box }, width, visibleHeight) => {
  const bezel = Math.round(width * 0.035);
  const screenWidth = width - bezel * 2;
  const screenHeight = visibleHeight - bezel;
  const sourceHeight = Math.round((box.width * screenHeight) / screenWidth);
  const { height: fileHeight } = await sharp(file).metadata();
  if (box.top + sourceHeight > fileHeight) {
    throw new Error(`${path.basename(file)} is too short for a ${width}px phone that is ${visibleHeight}px tall; make it wider or start it lower.`);
  }
  const screen = await sharp(file)
    .extract({ left: box.left, top: box.top, width: box.width, height: sourceHeight })
    .resize(screenWidth, screenHeight)
    .png()
    .toBuffer();
  const radius = Math.round(width * 0.15);
  const innerRadius = Math.round(screenWidth * 0.12);
  const body = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${visibleHeight}">
  <rect width="${width}" height="${visibleHeight + radius * 2}" rx="${radius}" fill="#05080f"/>
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${visibleHeight + radius * 2}" rx="${radius}" fill="none" stroke="#3a4660" stroke-width="1.5"/>
</svg>`);
  const topMask = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${screenWidth}" height="${screenHeight}">
  <rect width="${screenWidth}" height="${screenHeight + innerRadius * 2}" rx="${innerRadius}" fill="#fff"/>
</svg>`);
  const roundedScreen = await sharp(screen)
    .composite([{ input: topMask, blend: "dest-in" }])
    .png()
    .toBuffer();
  return sharp(body)
    .composite([{ input: roundedScreen, left: bezel, top: bezel }])
    .png()
    .toBuffer();
};

const background = ({ name, eyebrow, heading, lead, labels = [] }) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
  <defs>
    <linearGradient id="night" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0c1322"/>
      <stop offset="0.6" stop-color="#112033"/>
      <stop offset="1" stop-color="#0f3a48"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#2bb3b1" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#2bb3b1" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#7fe0d6"/>
      <stop offset="1" stop-color="#8fb4ff"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#night)"/>
  <circle cx="930" cy="360" r="430" fill="url(#glow)"/>
  <text x="134" y="111" font-size="34" font-weight="700" fill="#ffffff">${escapeXml(name)}</text>
  <text x="64" y="206" font-size="19" font-weight="700" letter-spacing="3" fill="#7fe0d6">${escapeXml(eyebrow.toUpperCase())}</text>
  <text x="60" y="284" font-size="70" font-weight="700" letter-spacing="-2" fill="#ffffff">${escapeXml(heading[0])}</text>
  <text x="60" y="364" font-size="70" font-weight="700" letter-spacing="-2" fill="url(#accent)">${escapeXml(heading[1])}</text>
  <text x="64" y="420" font-size="22" fill="#b9c5d8">${escapeXml(lead)}</text>
  ${labels
    .map(
      ({ text, x }) =>
        `<text x="${x}" y="556" font-size="22" font-weight="700" fill="#e6edf7">${escapeXml(text)}</text>`,
    )
    .join("\n  ")}
</svg>`;

const build = async ({ output, brandIcon, phones, appIcons = [], ...copy }) => {
  const iconSize = 52;
  const labels = appIcons.map(({ label }, index) => ({ text: label, x: 64 + index * 168 + iconSize + 14 }));
  const layers = [
    { input: await roundedIcon(brandIcon, 56), left: 64, top: 70 },
    ...(await Promise.all(
      appIcons.map(async ({ file }, index) => ({
        input: await roundedIcon(file, iconSize),
        left: 64 + index * 168,
        top: 520,
      })),
    )),
    ...(await Promise.all(
      phones.map(async ({ source, left, top, width }) => ({
        input: await phone(source, width, HEIGHT - top),
        left,
        top,
      })),
    )),
  ];
  const file = path.join(root, "public/assets/social", output);
  await sharp(Buffer.from(background({ ...copy, labels })))
    .composite(layers)
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(file);
  console.log(`Wrote ${path.relative(root, file)}`);
};

await build({
  output: "og-image-studio.jpg",
  brandIcon: path.join(root, "public/assets/brand-mark.png"),
  name: "iRana Labs",
  eyebrow: "An app studio",
  heading: ["Good ideas,", "made useful."],
  lead: "Focused apps for iPhone, iPad, Mac and Apple TV.",
  appIcons: [
    { file: icon("cams"), label: "Cams" },
    { file: icon("lens"), label: "Lens" },
    { file: icon("desk"), label: "Desk" },
  ],
  phones: [
    { source: shot("cams", "01-cameras.jpg"), left: 610, top: 150, width: 250 },
    { source: shot("lens", "01-live-camera.jpg"), left: 950, top: 160, width: 250 },
    { source: shot("desk", "02-computers.jpg"), left: 780, top: 116, width: 250 },
  ],
});

await build({
  output: "og-image-cams.jpg",
  brandIcon: icon("cams"),
  name: "iRana Cams",
  eyebrow: "IP camera viewer",
  heading: ["Your cameras,", "in one place."],
  lead: "Live ONVIF and RTSP cameras on every Apple device.",
  phones: [
    { source: shot("cams", "02-dashboard.jpg"), left: 905, top: 150, width: 260 },
    { source: shot("cams", "01-cameras.jpg"), left: 690, top: 100, width: 260 },
  ],
});

await build({
  output: "og-image-desk.jpg",
  brandIcon: icon("desk"),
  name: "iRana Desk",
  eyebrow: "Remote desktop",
  heading: ["Your Mac,", "in your pocket."],
  lead: "See and control your Mac from iPhone and iPad.",
  phones: [
    { source: shot("desk", "04-nearby.jpg"), left: 905, top: 150, width: 260 },
    { source: shot("desk", "02-computers.jpg"), left: 690, top: 100, width: 260 },
  ],
});

await build({
  output: "og-image-idphoto.jpg",
  brandIcon: icon("idphoto"),
  name: "iRana ID Photo",
  eyebrow: "Passport, visa and ID photos",
  heading: ["ID photos,", "made at home."],
  lead: "Check, size and print on iPhone and iPad.",
  phones: [
    { source: shot("idphoto", "04-sizes.jpg"), left: 905, top: 150, width: 260 },
    { source: shot("idphoto", "01-result.jpg"), left: 690, top: 100, width: 260 },
  ],
});

await build({
  output: "og-image-good-first.jpg",
  brandIcon: path.join(root, "public/assets/good-first-icon.png"),
  name: "Good First",
  eyebrow: "Earn your screen time",
  heading: ["Do good first,", "then scroll."],
  lead: "Walk, study or read to unlock your apps.",
  phones: [
    { source: shot("goodfirst", "03-walk.jpg"), left: 905, top: 150, width: 260 },
    { source: shot("goodfirst", "02-today.jpg"), left: 690, top: 100, width: 260 },
  ],
});

await build({
  output: "og-image-humnest.jpg",
  brandIcon: path.join(root, "public/assets/humnest-icon.png"),
  name: "Humnest",
  eyebrow: "Sleep sounds and white noise",
  heading: ["A sound machine", "in your pocket."],
  lead: "Fan, shush, heartbeat and more, with a sleep timer.",
  phones: [
    { source: shot("humnest", "03-timer.jpg"), left: 905, top: 150, width: 260 },
    { source: shot("humnest", "02-now-playing.jpg"), left: 690, top: 100, width: 260 },
  ],
});

await build({
  output: "og-image-solar-peek.jpg",
  brandIcon: path.join(root, "public/assets/solar-peek-icon.png"),
  name: "Solar Peek: Live Inverter",
  eyebrow: "Live solar, battery and grid",
  heading: ["See your solar", "as it happens."],
  lead: "Live from your inverter, over your own Wi-Fi.",
  phones: [
    { source: shot("solarpeek", "03-today.jpg"), left: 905, top: 150, width: 260 },
    { source: shot("solarpeek", "01-live.jpg"), left: 690, top: 100, width: 260 },
  ],
});
