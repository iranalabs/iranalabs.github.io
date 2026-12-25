// Step-by-step guides. The words of each guide are in src/page-content; titles
// and descriptions for search are in the locale data.
export const GUIDES = {
  guideOldIphoneCamera: {
    cover: "old-iphone-security-camera",
    published: "2026-12-25",
    updated: "2026-12-25",
    socialImage: "/assets/social/og-image-lens.jpg",
  },
  guidePassportPhoto: {
    cover: "passport-photo-at-home",
    published: "2026-12-25",
    updated: "2026-12-25",
    socialImage: "/assets/social/og-image-idphoto.jpg",
  },
};

// Drawn by scripts/build-guide-covers.mjs.
export const guideCover = (cover, width) => `/assets/guides/${cover}-${width}.webp`;

const texts = {
  en: {
    menu: "Guides",
    heading: "Simple how-tos.",
    lead: "Step-by-step help with the things our apps are made for, including when you need something else.",
    // {date} becomes the date in the page's language.
    updated: "Updated {date}",
    read: "Read the guide",
    guideLabel: "Guide:",
    artNote: "The person in the pictures is AI-generated, not a real person.",
    guideOldIphoneCamera: {
      heading: "How to use an old iPhone as a security camera",
      summary: "Which iPhones still work, how to set one up over Wi-Fi without an account, and what it can't do.",
    },
    guidePassportPhoto: {
      heading: "How to take a passport photo at home with your iPhone",
      summary: "How to light and frame the photo, what the US, UK, Canada and Australia accept, and which edits get a photo refused.",
    },
  },
};

export function getGuides(locale = "en") {
  if (!texts[locale]) throw new Error(`Missing guides text for ${locale}`);
  return texts[locale];
}

export function guideDate(date, locale = "en") {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(locale, { dateStyle: "long", timeZone: "UTC" });
}
