// Draws the cover pictures of the guides from the app screenshots. Run it by
// hand after a source screenshot changes: `node scripts/build-guide-covers.mjs`.
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public/assets/guides");
mkdirSync(output, { recursive: true });

// Cuts one area out of a screenshot, for use as an <image> in the SVG.
const crop = async (file, left, top, width, height) => {
  const data = await sharp(path.join(root, "image-sources", file))
    .extract({ left, top, width, height })
    .jpeg({ quality: 95 })
    .toBuffer();
  return `data:image/jpeg;base64,${data.toString("base64")}`;
};

const backyard = await crop("lens/screenshots/iphone/01-live-camera.jpg", 172, 1184, 862, 482);
const portrait = await crop("idphoto/screenshots/en/iphone/01-result.jpg", 352, 950, 614, 789);

const shadow = `<filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#07102b" flood-opacity=".38"/></filter>`;
const svg = (content) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 960 640">${content}</svg>`,
);

const oldIphoneCamera = svg(`
  <defs>
    ${shadow}
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12808a"/><stop offset="1" stop-color="#1b2a63"/></linearGradient>
    <clipPath id="old"><rect x="152" y="176" width="406" height="228" rx="3"/></clipPath>
    <clipPath id="new"><rect x="706" y="232" width="164" height="336" rx="22"/></clipPath>
  </defs>
  <rect width="960" height="640" fill="url(#wall)"/>
  <circle cx="850" cy="60" r="210" fill="#7fe0c3" opacity=".16"/>
  <circle cx="90" cy="110" r="150" fill="#fff" opacity=".06"/>
  <rect y="520" width="960" height="120" fill="#0e1738" opacity=".55"/>
  <path d="M600 292c40 0 92 30 92 74" fill="none" stroke="#9bedd8" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 15"/>
  <path d="M316 420h80l34 104H282z" fill="#e8ecfa"/>
  <rect x="246" y="512" width="220" height="20" rx="10" fill="#fff"/>
  <g filter="url(#shadow)">
    <rect x="80" y="156" width="552" height="268" rx="42" fill="#10131f"/>
    <rect x="80" y="156" width="552" height="268" rx="42" fill="none" stroke="#5c6787" stroke-width="4"/>
  </g>
  <rect x="106" y="262" width="8" height="56" rx="4" fill="#39415c"/>
  <circle cx="594" cy="290" r="23" fill="none" stroke="#4b5575" stroke-width="4"/>
  <image href="${backyard}" x="152" y="176" width="408" height="228" preserveAspectRatio="xMidYMid slice" clip-path="url(#old)"/>
  <g filter="url(#shadow)"><rect x="696" y="222" width="184" height="356" rx="32" fill="#0b0e19"/></g>
  <g clip-path="url(#new)">
    <rect x="706" y="232" width="164" height="336" fill="#f3f5fc"/>
    <image href="${backyard}" x="716" y="284" width="144" height="81" preserveAspectRatio="xMidYMid slice"/>
    <rect x="716" y="388" width="88" height="11" rx="5.500" fill="#1b2444"/>
    <rect x="716" y="408" width="122" height="8" rx="4" fill="#b8c0da"/>
    <rect x="716" y="436" width="67" height="54" rx="12" fill="#dfe5f7"/>
    <rect x="793" y="436" width="67" height="54" rx="12" fill="#dfe5f7"/>
    <rect x="716" y="500" width="144" height="40" rx="20" fill="#12808a"/>
  </g>
  <rect x="764" y="242" width="48" height="13" rx="6.500" fill="#0b0e19"/>
`);

const photo = (x, y, width) => {
  const height = (width * 45) / 35;
  return `<image href="${portrait}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"/>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" fill="none" stroke="#c9d0e4" stroke-width="1.500"/>`;
};
const passportPhoto = svg(`
  <defs>
    ${shadow}
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9f3ea"/><stop offset="1" stop-color="#cdd8fb"/></linearGradient>
    <clipPath id="screen"><rect x="560" y="82" width="252" height="516" rx="34"/></clipPath>
  </defs>
  <rect width="960" height="640" fill="url(#wall)"/>
  <circle cx="110" cy="80" r="170" fill="#fff" opacity=".45"/>
  <circle cx="900" cy="590" r="210" fill="#7fe0c3" opacity=".35"/>
  <g transform="rotate(-7 290 330)" filter="url(#shadow)">
    <rect x="110" y="120" width="352" height="424" rx="6" fill="#fff"/>
    ${photo(140, 146, 138)}${photo(294, 146, 138)}${photo(140, 338, 138)}${photo(294, 338, 138)}
  </g>
  <g filter="url(#shadow)"><rect x="546" y="68" width="280" height="544" rx="46" fill="#0b0e19"/></g>
  <g clip-path="url(#screen)">
    <rect x="560" y="82" width="252" height="516" fill="#f3f5fc"/>
    <image href="${portrait}" x="584" y="146" width="204" height="262" preserveAspectRatio="xMidYMid slice"/>
    <ellipse cx="686" cy="262" rx="78" ry="98" fill="none" stroke="#12a08a" stroke-width="4" stroke-dasharray="10 9"/>
    <path d="M584 176v-30h30M758 146h30v30M788 378v30h-30M614 408h-30v-30" fill="none" stroke="#0f7f88" stroke-width="5"/>
    <circle cx="686" cy="502" r="40" fill="none" stroke="#0f7f88" stroke-width="5"/>
    <circle cx="686" cy="502" r="30" fill="#0f7f88"/>
  </g>
  <rect x="648" y="96" width="76" height="20" rx="10" fill="#0b0e19"/>
`);

for (const [name, cover] of Object.entries({
  "old-iphone-security-camera": oldIphoneCamera,
  "passport-photo-at-home": passportPhoto,
})) {
  for (const width of [480, 960]) {
    await sharp(cover).resize({ width }).webp({ quality: 84 }).toFile(path.join(output, `${name}-${width}.webp`));
  }
}
