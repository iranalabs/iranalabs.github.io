# iRana Labs website

Static website source for [iranalabs.com](https://iranalabs.com), published
from the public [`iranalabs/iranalabs.github.io`](https://github.com/iranalabs/iranalabs.github.io)
repository. Astro generates the deployable static site in `dist/`. App Store
Connect copy and screenshots are kept in the app repositories, not here.

## Develop and preview locally

Use Node.js 24 (`.nvmrc` pins `24.22.1`, the version CI uses), then install and run Astro's
development server from the repository root:

```sh
nvm use
npm ci
npm run dev
```

Open the local URL printed by Astro. To test the generated static output:

```sh
npm run build
npm run preview
```

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` installs the locked Node
dependencies, then builds and verifies the site. It runs on every pull request
as a check, and on every push to `main` it also deploys `dist/`; it can be
started manually too. The repository's **Settings > Pages** is configured to
use **GitHub Actions**. The default Pages URL is <https://iranalabs.github.io/>.

Each production build gets a unique `SITE_BUILD_ID`. A page left open compares
it with `/site-version.json` when its tab returns from the background, and
reloads for a newer build only if the visitor has not scrolled, clicked, typed
or started the setup video. Styles are inlined to avoid a render-blocking
request.

Only files that pages link belong in `public/`: icons, favicons, the App Store
badges and the social images. Source images that are too large to serve live in
`image-sources/` (Cams screenshots per locale and platform, and the Lens
marketing screenshots). The `dev` and `build` scripts generate responsive WebP
variants from them and from the two app icons into `public/assets/optimized/`.
A variant is re-encoded only when its source is newer, and variants that no
longer belong to any image are deleted. Generated images and their manifest are
ignored by Git. Image URLs include content-derived versions so replacements are
not served from an old browser cache. GitHub Pages controls the cache lifetime
of deployed files.

The Lens social preview is composed by `node scripts/build-lens-social-image.mjs`;
rerun it by hand if the Lens icon or its first iPhone screenshot changes.

To use `iranalabs.com`, a repository administrator must set it as the custom
domain under **Settings > Pages**; an Actions-based deployment does not read a
`CNAME` file, so the repository does not carry one. At the domain
registrar, configure the apex (`@`) with the four GitHub Pages A records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Optionally add the four IPv6 AAAA records:

```text
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

For `www.iranalabs.com`, add a CNAME pointing to `iranalabs.github.io`. Remove
registrar parking records that conflict with these values. DNS changes can take
time to propagate. Once Pages verifies the domain, enable **Enforce HTTPS** and
check both the apex and `www` hostname.

The official setup guidance is
[GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Screenshots

The Cams screenshots in `image-sources/screenshots/` are composed in the
private iRana Cams app repository, which holds the App Store listing copy, the
captures and the script that builds both the App Store uploads and these
website copies. To refresh them, run that repository's
`AppStore/Source/build_store_screenshots.py` with
`--website-dir ../iranalabs.github.io/image-sources/screenshots`, then
`npm run images` here.

## Site pages

- `/` - iRana Labs
- `/apps/` - Apps
- `/about/` - About iRana Labs
- `/apps/irana-cams/` - iRana Cams
- `/apps/irana-cams/privacy/` - iRana Cams privacy policy
- `/apps/irana-cams/support/` - iRana Cams support
- `/apps/irana-lens/` - iRana Lens
- `/apps/irana-lens/privacy/` - iRana Lens privacy policy
- `/apps/irana-lens/support/` - iRana Lens support
- `/apps/good-first/privacy/` - Good First privacy policy (English only)
- `/apps/good-first/support/` - Good First support (English only)
- `/apps/humnest/privacy/` - Humnest privacy policy (English only)
- `/apps/humnest/support/` - Humnest support (English only)
- `/{locale}/`, `/{locale}/apps/`, and `/{locale}/about/` - localized studio pages
- `/{locale}/apps/irana-cams/` - localized iRana Cams pages

Available locales are Latin American Spanish (`es-419`), Brazilian Portuguese
(`pt-BR`), German (`de`), French (`fr`), and Japanese (`ja`). The shared
language selector links to the equivalent page when it is published in the
selected locale. Translated privacy and support pages are retained as drafts in
`src/drafts/localized-pages/` until qualified-speaker review; only the English
legal and support pages are currently published.
