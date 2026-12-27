import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { SCREENSHOT_NAMES, SCREENSHOT_PLATFORMS } from "../src/data/screenshots.mjs";
import { DEFAULT_LOCALE, LOCALES, camsScreenshotLocale } from "../src/data/site-config.mjs";
import { LENS_APP_ICON, LENS_SCREENSHOTS } from "../src/data/lens-images.mjs";
import { DESK_APP_ICON, DESK_SCREENSHOTS } from "../src/data/desk.mjs";
import { IDPHOTO_APP_ICON, IDPHOTO_SCREENSHOTS } from "../src/data/idphoto.mjs";
import { NEW_APPS } from "../src/data/new-apps.mjs";
import { QUAY_APP_ICON, QUAY_SCREENSHOTS } from "../src/data/quay.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "public/assets/optimized");
await mkdir(outputDirectory, { recursive: true });

// Source images live outside public/ so that only what pages link is deployed.
// Paths passed to optimize() are relative to the repository root.
const scriptModified = (await stat(fileURLToPath(import.meta.url))).mtimeMs;
const generated = new Set();
let encoded = 0;
let reused = 0;

async function modifiedTime(file) {
  try {
    return (await stat(file)).mtimeMs;
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

async function optimize(source, name, widths, expectedDimensions) {
  const sourcePath = path.join(root, source);
  const sourceModified = (await stat(sourcePath)).mtimeMs;
  const metadata = await sharp(sourcePath).metadata();
  if (!metadata.width || Math.max(...widths) > metadata.width) {
    throw new Error(`${source}: source image is too narrow for the requested variants`);
  }
  if (expectedDimensions && (metadata.width !== expectedDimensions.width || metadata.height !== expectedDimensions.height)) {
    throw new Error(`${source}: dimensions do not match the screenshot configuration`);
  }

  const variants = await Promise.all(widths.map(async (width) => {
    const filename = `${name}-${width}.webp`;
    const outputPath = path.join(outputDirectory, filename);
    generated.add(filename);
    // Re-encode only when the source or this script changed after the variant
    // was written.
    const outputModified = await modifiedTime(outputPath);
    let image;
    if (outputModified !== null && outputModified > sourceModified && outputModified > scriptModified) {
      image = await readFile(outputPath);
      reused += 1;
    } else {
      image = await sharp(sourcePath)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer();
      await writeFile(outputPath, image);
      encoded += 1;
    }
    const hash = createHash("sha256").update(image).digest("hex").slice(0, 16);
    return [width, `/assets/optimized/${filename}?v=${hash}`];
  }));
  return Object.fromEntries(variants);
}

const images = {
  icon: await optimize("public/assets/irana-cams-icon.png", "irana-cams-icon", [128, 400]),
  screenshots: Object.fromEntries(await Promise.all(LOCALES.filter(({ code }) => camsScreenshotLocale(code) === code).map(async ({ code }) => {
    const prefix = code === DEFAULT_LOCALE ? "" : `${code}/`;
    const platforms = await Promise.all(Object.entries(SCREENSHOT_PLATFORMS).map(async ([platform, config]) => [
      platform,
      Object.fromEntries(await Promise.all(SCREENSHOT_NAMES.map(async (name) => [
        name,
        await optimize(
          `image-sources/screenshots/${prefix}${platform}/${name}.jpg`,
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
  desk: {
    icon: await optimize(
      DESK_APP_ICON.source,
      DESK_APP_ICON.name,
      DESK_APP_ICON.widths,
      DESK_APP_ICON.dimensions,
    ),
    screenshots: Object.fromEntries(await Promise.all(
      Object.entries(DESK_SCREENSHOTS).map(async ([id, config]) => [
        id,
        await optimize(
          config.source,
          `irana-desk-${id}`,
          config.widths,
          { width: config.width, height: config.height },
        ),
      ]),
    )),
  },
  idphoto: {
    icon: await optimize(
      IDPHOTO_APP_ICON.source,
      IDPHOTO_APP_ICON.name,
      IDPHOTO_APP_ICON.widths,
      IDPHOTO_APP_ICON.dimensions,
    ),
    screenshots: Object.fromEntries(await Promise.all(
      Object.entries(IDPHOTO_SCREENSHOTS).map(async ([id, config]) => [
        id,
        await optimize(
          config.source,
          `irana-idphoto-${id}`,
          config.widths,
          { width: config.width, height: config.height },
        ),
      ]),
    )),
  },
  newApps: Object.fromEntries(await Promise.all(Object.entries(NEW_APPS).map(async ([pageId, app]) => [
    pageId,
    {
      icon: await optimize(app.icon.source, app.icon.name, app.icon.widths, app.icon.dimensions),
      screenshots: Object.fromEntries(await Promise.all(
        Object.entries(app.screenshots).map(async ([id, config]) => [
          id,
          await optimize(
            config.source,
            `${app.screenshotPrefix}-${id}`,
            config.widths,
            { width: config.width, height: config.height },
          ),
        ]),
      )),
    },
  ]))),
  quay: {
    icon: await optimize(
      QUAY_APP_ICON.source,
      QUAY_APP_ICON.name,
      QUAY_APP_ICON.widths,
      QUAY_APP_ICON.dimensions,
    ),
    screenshots: Object.fromEntries(await Promise.all(
      Object.entries(QUAY_SCREENSHOTS).map(async ([id, config]) => [
        id,
        await optimize(
          config.source,
          `harbor-glow-${id}`,
          config.widths,
          { width: config.width, height: config.height },
        ),
      ]),
    )),
  },
};

// Languages without their own Cams screenshots reuse another language's.
for (const { code } of LOCALES) images.screenshots[code] ??= images.screenshots[camsScreenshotLocale(code)];

await writeFile(
  path.join(root, "src/data/optimized-images.json"),
  `${JSON.stringify(images, null, 2)}\n`,
);

// Remove variants that no longer belong to any configured image.
let removed = 0;
for (const filename of await readdir(outputDirectory)) {
  if (generated.has(filename)) continue;
  await rm(path.join(outputDirectory, filename), { recursive: true });
  removed += 1;
}
console.log(
  `Optimized site images: ${encoded} encoded, ${reused} up to date, ${removed} stale removed.`,
);
