// Step-by-step guides. They are in English only for now (see
// ENGLISH_ONLY_PAGES); titles and descriptions are in locales.mjs.
export const GUIDES = {
  guideOldIphoneCamera: {
    heading: "How to use an old iPhone as a security camera",
    summary: "Which iPhones still work, how to set one up over Wi-Fi without an account, and what it can't do.",
    published: "2026-12-25",
    updated: "2026-12-25",
    socialImage: "/assets/social/og-image-lens.jpg",
    socialImageAlt: "iRana Lens: turn an iPhone or iPad into a live camera for iRana Cams.",
  },
  guidePassportPhoto: {
    heading: "How to take a passport photo at home with your iPhone",
    summary: "How to light and frame the photo, what the US, UK, Canada and Australia accept, and which edits get a photo refused.",
    published: "2026-12-25",
    updated: "2026-12-25",
    socialImage: "/assets/social/og-image-idphoto.jpg",
    socialImageAlt: "iRana ID Photo: ID photos, made at home. A finished photo and the list of document sizes on iPhone.",
  },
};

export function guideDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
}
