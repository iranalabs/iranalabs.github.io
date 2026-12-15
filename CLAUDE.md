# iRana Labs website

Astro static site for iranalabs.com, deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to
`main` (so pushing to `main` publishes the live site). The same workflow builds every pull request as a check.
App Store copy and screenshots live in the app repositories, not here.

## Build and check

- Node 24 (`.nvmrc` pins `24.22.1`): `nvm use && npm ci`.
- `npm run build` runs the locale check, the Astro build and `scripts/verify-built-site.mjs`. It must pass before every commit.
- `npm run check:locales` alone for copy-only changes; `npm run dev` or `npm run preview` (port 4321) to look at pages.
- Check changed pages at mobile and desktop widths, in light and dark mode.

## Code style

- Follow the existing structure in `src/` (components, layouts, pages, data, styles). Reuse components before adding new ones.
- Keep every locale in step when changing copy; the locale check fails otherwise.
- Keep the site fast and static: optimise images through `npm run images`, no new runtime dependencies without a reason.
- Only files a page links go in `public/`. Large source images go in `image-sources/` and are served as generated WebP variants.
- Use semantic HTML, alt text on images and good colour contrast.
- Don't hand-edit `dist/`; it is build output.

## Stop everything you start for testing

Any simulator, emulator, dev server or other background process started to build, run or test must be
stopped as soon as that testing is done, before moving on or reporting results. Stop only what you started. Examples:
- Stop `npm run dev` / `npm run preview` servers you started (Ctrl-C, or kill their process id), and close browser tabs you opened for checking.

## General practices

- Make small, focused changes; don't reformat unrelated files in the same change.
- Keep commits small, one logical change each, with a clear message saying why.
- Don't commit or push without the owner's go-ahead; a push to `main` goes live.
- Never commit secrets or tokens.
- Report results honestly: say what was checked and what wasn't.
