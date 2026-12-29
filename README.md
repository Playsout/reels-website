# Eyeline Website

Static, dependency-light implementation of the Eyeline website as an
endorsed Playsout product. The site follows the approved Playsout identity:
official master logo, Playsout and Red Hat Display typefaces, approved colour
tokens and 3D material renders. It targets `https://reels.playsout.com`.

## Run Locally

From this directory:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`.

There is no frontend bundling step. For a deployable package, run:

```powershell
pwsh -NoProfile -File .\build-release.ps1
```

This writes the web root to `dist/eyeline-site-YYYYMMDD/`, together with a
ZIP archive and SHA-256 checksum. Upload the contents of the release directory
to the web root, or deploy the ZIP through your hosting provider.

If `deploy/` exists, its hosting examples are included in the release; it is
optional for providers that use the included `_headers` file.

## Configure Downloads

Add the signed production installer URLs in `site-config.js`:

```js
window.EYELINE_SITE_CONFIG = {
  downloads: {
    macAppleSilicon: "https://.../Eyeline-arm64.dmg",
    macIntel: "https://.../Eyeline-x64.dmg",
    windows: "https://.../Eyeline-Setup.exe"
  }
};
```

While a URL is empty, the matching download button shows an availability
message rather than linking to a broken file.

## Language

The homepage is English only, in line with the current Playsout brand
guideline. The starter legal pages keep their existing bilingual renderer for
legal accessibility; a formal Chinese homepage extension still requires an
approved language policy and approved CJK typography.

## Files

- `index.html`: production homepage.
- `styles.css`: homepage design system and responsive layout.
- `app.js`: format tabs, workflow steps, navigation, showcase motion and download UI.
- `site-config.js`: deployment-owned download URLs.
- `privacy.html` / `terms.html`: starter legal pages in English and Chinese.
- `legal.css` / `legal.js`: legal page presentation and language switching.
- `assets/brand/playsout-logo-horizontal-anthracite.svg` and
  `assets/brand/playsout-logo-horizontal-white.svg`: official Playsout master
  lockups used in the header and footer.
- `assets/brand/playsout-semibold.woff2`: approved Playsout headline face.
- `assets/brand/redhatdisplay-variable.ttf`: approved Red Hat Display variable
  text face.
- `assets/brand/OFL-RedHatDisplay.txt`: SIL Open Font License for Red Hat
  Display.
- `assets/brand/playsout-app-icon.png`: approved Playsout icon source, retained
  unchanged as a parent-brand asset.
- `assets/brand/favicon-eyeline-32.png`,
  `assets/brand/apple-touch-icon-eyeline-180.png`,
  `assets/brand/eyeline-icon-192.png` and
  `assets/brand/eyeline-icon-512.png`: Eyeline browser and install icons
  generated from the official transparent chameleon render.
- `assets/brand/playsout-icons-sprite.svg`: approved Playsout interface icons.
- `assets/brand/renders/*.png`: approved 3D material renders used in the
  workflow and final CTA. The hero temporarily uses `assets/banner.mp4`.
- `assets/brand/og-eyeline.jpg`: 1200x630 social sharing card generated from
  the new homepage hero.
- `_headers`: cache and security defaults for Netlify or Cloudflare Pages.
- `deploy/nginx.conf.example`: self-hosted Nginx baseline with gzip and cache
  policy.

## Hosting Notes

Recommended cache policy:

- `index.html`, `privacy.html`, `terms.html`: short cache or revalidate.
- `styles.css`, `app.js`, `legal.css`, `legal.js`: short cache while iterating.
- `assets/*`: long cache with content hashing or deployment
  versioning.

Serve the directory over HTTPS and gzip or Brotli text assets.
Serve MP4 files with HTTP Range support so the player progress control can
seek. Python's built-in `http.server` does not implement byte ranges; use a
Range-capable static server when testing seeking locally.

## Performance

- No framework runtime and no third-party network requests.
- Icons are drawn from the approved Playsout sprite, with no third-party icon
  library at runtime.
- The header uses the official vector horizontal lockup; raster icons are
  generated only for browser and install surfaces.
- Playsout SemiBold and Red Hat Display are self-hosted and preloaded.
- HTML, CSS and JavaScript compress well with Brotli. Keep Brotli enabled for
  HTML, CSS, JavaScript and SVG on the production host.
- Do not add a second icon library. Request new symbols in the approved
  Playsout icon style when an icon is missing.
- The production page can run under a self-only CSP. Inline style attributes
  were removed; the only inline script is the hashed JSON-LD block on the home
  page.

Re-run Lighthouse against the deployed HTTPS host after enabling Brotli.

## Accessibility

The homepage includes semantic landmarks, keyboard-operable format tabs,
visible focus styles and reduced-motion handling. The first design pass was
checked at 320px, 390px, 768px and 1440px for horizontal overflow and runtime
errors. Run the full axe/Lighthouse and real-device matrix again before launch.

## Launch Checklist

- Replace the starter legal copy with counsel-reviewed policy text.
- Add real installer URLs in `site-config.js`.
- Replace the remaining concept footage in the Work section with approved
  Eyeline output footage and product captures.
- Confirm the formal Eyeline sub-brand lockup, product copy, copyright and
  company contact details with Playsout.
- Complete the deferred performance and mobile pacing pass before launch.
- Add analytics only after a privacy decision and consent strategy are approved.
- Verify `og:image` with the final social sharing asset.
