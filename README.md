# Skyble

Brand home for the Skyble Android app family.

- **Site:** https://skyble.pages.dev/
- **Apps:** Skyble Browser, Skyble Tube, more in the works
- **Contact:** skyblesoftware@gmail.com

This repository only holds the landing site. Each app keeps its own repository.

| App | Repo |
| --- | --- |
| Skyble Browser | https://github.com/skyble-software/skyble-browser |
| Skyble Tube | https://github.com/skyble-software/skyble-tube |

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, app cards, how it is built, stats, install steps, FAQ |
| `browser.html` | Skyble Browser: download box, screenshots, full feature list, requirements |
| `tube.html` | Skyble Tube: features, install, intent API, licence |
| `about.html` | Story, rules the apps follow, how they are built |
| `privacy.html` | Site and app privacy, in plain words |
| `404.html` | Not-found page (Cloudflare serves this automatically) |

## Files

- `assets/style.css` — the whole design. One file, no framework, no build step.
- `assets/logo.png` — brand mark (the S with the Android robot), 256 px, transparent background.
- `assets/browser-icon.png`, `assets/tube-icon.png` — app icons.
- `assets/shots/1-4.png` — Skyble Browser screenshots.
- `robots.txt`, `sitemap.xml` — update the sitemap when a page is added.

## Editing

No build. Edit a file, commit, push to `main`, and Cloudflare Pages deploys it.
GitHub Pages serves the same files from `main` at
https://skyble-software.github.io/skyble/.

Canonical URLs, Open Graph tags and the Search Console verification meta tag
(`tIF-3J-3fwVs4ZSwPdp_gmtNhUbtHkVPebz_ugqJgPI`) live in the `<head>` of each
page. Keep them when editing.
