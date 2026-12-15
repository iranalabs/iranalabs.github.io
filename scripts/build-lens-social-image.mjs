// Composes the 1200 x 630 social preview for the iRana Lens pages from the
// Lens icon and its first iPhone screenshot. Run it by hand after either source
// changes: `node scripts/build-lens-social-image.mjs`. The text is rendered
// with the system's Helvetica or Arial.
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public/assets/social/og-image-lens.jpg");

const rounded = async (file, width, height, radius) =>
  sharp(file)
    .resize({ width, height, fit: "cover", position: "top" })
    .composite([{
      input: Buffer.from(
        `<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" fill="#fff"/></svg>`,
      ),
      blend: "dest-in",
    }])
    .png()
    .toBuffer();

const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
  <defs>
    <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f7f9fc"/>
      <stop offset="1" stop-color="#eef5f8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#paper)"/>
  <circle cx="1210" cy="-20" r="210" fill="#dff3ea"/>
  <circle cx="-30" cy="660" r="80" fill="#e6ecfb"/>
  <text x="130" y="222" font-size="24" font-weight="700" fill="#172033">iRana Lens</text>
  <text x="58" y="278" font-size="15" font-weight="700" letter-spacing="2.4" fill="#4e6fae">IPHONE AND IPAD CAMERA COMPANION</text>
  <text x="56" y="340" font-size="58" font-weight="700" letter-spacing="-1.5" fill="#172033">See the view</text>
  <text x="56" y="406" font-size="58" font-weight="700" letter-spacing="-1.5" fill="#315eb3">before you stream.</text>
  <text x="58" y="452" font-size="19" fill="#536076">Turn an iPhone or iPad into a camera for iRana Cams.</text>
  <rect x="866" y="52" width="268" height="566" rx="40" fill="#d9e0ea"/>
  <rect x="860" y="44" width="268" height="566" rx="40" fill="#111a2b"/>
</svg>`);

await sharp(background)
  .composite([
    {
      input: await rounded(path.join(root, "public/assets/irana-lens-icon.png"), 56, 56, 13),
      left: 58,
      top: 184,
    },
    {
      input: await rounded(
        path.join(root, "image-sources/lens/screenshots/iphone/01-live-camera.jpg"),
        248,
        546,
        30,
      ),
      left: 870,
      top: 54,
    },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(output);
console.log(`Wrote ${path.relative(root, output)}`);
