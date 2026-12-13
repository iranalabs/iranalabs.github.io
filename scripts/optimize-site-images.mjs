import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { SCREENSHOT_NAMES, SCREENSHOT_PLATFORMS } from "../src/data/screenshots.mjs";
import { DEFAULT_LOCALE, LOCALES } from "../src/data/site-config.mjs";
import { LENS_APP_ICON, LENS_SCREENSHOTS } from "../src/data/lens-images.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "public/assets/optimized");
await mkdir(outputDirectory, { recursive: true });

async function optimize(source, name, widths, expectedDimensions) {
  const sourcePath = path.join(root, "public", source);
  const metadata = await sharp(sourcePath).metadata();
  if (!metadata.width || Math.max(...widths) > metadata.width) {
    throw new Error(`${source}: source image is too narrow for the requested variants`);
  }
  if (expectedDimensions && (metadata.width !== expectedDimensions.width || metadata.height !== expectedDimensions.height)) {
    throw new Error(`${source}: dimensions do not match the screenshot configuration`);
  }

  const variants = await Promise.all(widths.map(async (width) => {
    const image = await sharp(sourcePath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
    const hash = createHash("sha256").update(image).digest("hex").slice(0, 16);
    const filename = `${name}-${width}.webp`;
    await writeFile(path.join(outputDirectory, filename), image);
    return [width, `/assets/optimized/${filename}?v=${hash}`];
  }));
  return Object.fromEntries(variants);
}

const images = {
  icon: await optimize("assets/irana-cams-icon.png", "irana-cams-icon", [128, 400]),
  screenshots: Object.fromEntries(await Promise.all(LOCALES.map(async ({ code }) => {
    const prefix = code === DEFAULT_LOCALE ? "" : `${code}/`;
    const platforms = await Promise.all(Object.entries(SCREENSHOT_PLATFORMS).map(async ([platform, config]) => [
      platform,
      Object.fromEntries(await Promise.all(SCREENSHOT_NAMES.map(async (name) => [
        name,
        await optimize(
          `assets/screenshots/${prefix}${platform}/${name}.jpg`,
          platform === "iphone" ? `${code}-${name}` : `${code}-${platform}-${name}`,
          config.widths,
          config,
        ),
      ]))),
    ]));
    return [code, Object.fromEntries(platforms)];
  }))),
  lens: {
    icon: await optimize(
      LENS_APP_ICON.source,
      LENS_APP_ICON.name,
      LENS_APP_ICON.widths,
      LENS_APP_ICON.dimensions,
    ),
    screenshots: Object.fromEntries(await Promise.all(
      Object.entries(LENS_SCREENSHOTS).map(async ([id, config]) => [
        id,
        await optimize(
          config.source,
          `irana-lens-${id}`,
          config.widths,
          { width: config.width, height: config.height },
        ),
      ]),
    )),
  },
};

await writeFile(
  path.join(root, "src/data/optimized-images.json"),
  `${JSON.stringify(images, null, 2)}\n`,
);
console.log("Generated optimized site images.");
