# iRana Labs website

Static website source for [iranalabs.com](https://iranalabs.com), published
from the public [`iranalabs/iranalabs.github.io`](https://github.com/iranalabs/iranalabs.github.io)
repository. Astro generates the deployable static site in `dist/`; App Store
Connect copy and source screenshots are kept in `app-store/`.

## Develop and preview locally

Use Node.js `24.22.1` (the version in `.nvmrc`), then install and run Astro's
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
dependencies, builds and verifies the site, then deploys `dist/` on every push
to `main`; it can also be started manually. The repository's **Settings > Pages**
is configured to use **GitHub Actions**. The default Pages URL is
<https://iranalabs.github.io/>.

Each production build gets a unique `SITE_BUILD_ID`. Pages compare it with
`/site-version.json` on load, when the tab becomes visible, and periodically;
when a newer build is available, the page reloads. Styles are inlined to avoid
a render-blocking request. Browsers still
showing HTML from before this checker was first deployed may need one refresh.

The `dev` and `build` scripts generate responsive WebP images from the Cams
and Lens app icons, Cams screenshots, and Lens marketing screenshots. Generated
images and their manifest are ignored by Git; rerun `npm run images` after
updating those source assets. Image URLs include content-derived versions so
replacements are not served from an old browser cache. GitHub Pages controls
the cache lifetime of deployed files.

Lens marketing artwork and its app icon are kept under
`public/assets/lens/`; update those source files and rerun `npm run images` to
refresh the responsive WebP variants.

To use `iranalabs.com`, a repository administrator must set it as the custom
domain under **Settings > Pages**. A `CNAME` file in the deployed artifact does
not configure the domain for an Actions-based deployment. At the domain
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

## App Store screenshots

The English iPhone, iPad, and Mac Demo Mode captures are under
`app-store/source/`. The builder accepts captures in `iphone/`, `ipad/`, and
`mac/` subfolders. Apple TV upload captures are 1920 × 1080 JPEGs under
`site/assets/screenshots/tvos/`; localized sets are under
`site/assets/screenshots/<locale>/tvos/`. The builder composes branded
2880 × 1800 website images under `public/assets/screenshots/tvos/`. For App
Store Connect, it also creates 1920 × 1080 versions with the same promotional
copy under `public/assets/screenshots/app-store/tvos/`; localized versions are
under `public/assets/screenshots/app-store/<locale>/tvos/`. Upload these
App-Store-sized compositions, not the larger website images:

```sh
python3 scripts/build_store_screenshots.py --locale en
```

Localized iPhone, iPad, and Mac captures use the same device folders under a
locale subfolder, such as `/tmp/irana-captures/es-419/iphone/`. Pass the locale
and shared source root to compose them into
`public/assets/screenshots/<locale>/`:

```sh
python3 scripts/build_store_screenshots.py --locale es-419 --source-dir /tmp/irana-captures
```

Apple TV compositions can be regenerated independently; the default tvOS
source root is `site/assets/screenshots/`. This writes both the website
composition and its App Store Connect-sized counterpart:

```sh
python3 scripts/build_store_screenshots.py --locale ja --device tvos
```

Capture each app screen with `--app-store-screenshots`,
`-appearanceMode light`, and `-appLanguage <locale>` so the app UI and branded
copy match. Supported locales are `en`, `es-419`, `pt-BR`, `de`, `fr`, and
`ja`. `--output-dir` can select another destination.
Before capturing on iPhone or iPad simulators, set a consistent status bar:

```sh
xcrun simctl status_bar DEVICE_UDID override \
  --time 9:41 \
  --dataNetwork wifi --wifiMode active --wifiBars 3 \
  --cellularMode active --cellularBars 4 \
  --batteryState charged --batteryLevel 100
```

Replace `DEVICE_UDID` with the simulator identifier.
Use repeatable `--device` and `--scene` options to regenerate only selected
outputs—for example, `--device mac` or `--device ipad --scene cameras`.

The generated images include a simple bottom home indicator, with no notch or
hardware buttons on iPhone and iPad. Mac images use the captured app window;
Apple TV images use a 16:9 screen frame. The script requires librsvg
(`rsvg-convert`) and ImageMagick (`magick`), and writes to
`public/assets/screenshots/`, which Astro copies into `dist/`.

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
- `/{locale}/`, `/{locale}/apps/`, and `/{locale}/about/` - localized studio pages
- `/{locale}/apps/irana-cams/` - localized iRana Cams pages

Available locales are Latin American Spanish (`es-419`), Brazilian Portuguese
(`pt-BR`), German (`de`), French (`fr`), and Japanese (`ja`). The shared
language selector links to the equivalent page when it is published in the
selected locale. Translated privacy and support pages are retained as drafts in
`src/drafts/localized-pages/` until qualified-speaker review; only the English
legal and support pages are currently published.
