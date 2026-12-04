import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { DEFAULT_LOCALE, LOCALES } from "../src/data/site-config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "public/assets/optimized");
await mkdir(outputDirectory, { recursive: true });

async function optimize(source, name, widths) {
  const variants = await Promise.all(widths.map(async (width) => {
    const image = await sharp(path.join(root, "public", source))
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
    const screenshots = await Promise.all(["02-dashboard", "03-live-view"].map(async (name) => [
      name,
      await optimize(
        `assets/screenshots/${prefix}iphone/${name}.jpg`,
        `${code}-${name}`,
        [320, 600, 840],
      ),
    ]));
    return [code, Object.fromEntries(screenshots)];
  }))),
};

await writeFile(
  path.join(root, "src/data/optimized-images.json"),
  `${JSON.stringify(images, null, 2)}\n`,
);
console.log("Generated optimized site images.");
