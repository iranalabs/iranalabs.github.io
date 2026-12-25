import { idphotoScreenshot } from "./idphoto.mjs";
import { LENS_SCREENSHOTS } from "./lens-images.mjs";
import images from "./optimized-images.json";

// App screenshots for the GuideShots component.
export const lensShot = (id, alt, caption) => ({
  variants: images.lens.screenshots[id],
  config: LENS_SCREENSHOTS[id],
  alt,
  caption,
});

export function idphotoShot(shotId, alt, caption, locale = "en") {
  const { id, config } = idphotoScreenshot(shotId, locale);
  return { variants: images.idphoto.screenshots[id], config, alt, caption };
}
