# Cryndal

Brand home for the Cryndal Android app family.

- **Site:** https://cryndal.pages.dev/
- **Apps:** Cryndal Browser, Cryndal Tube, Cryndal Files (beta)
- **Contact:** contact.cryndal@gmail.com

This repository only holds the landing site. Each app keeps its own repository.

| App | Repo |
| --- | --- |
| Cryndal Browser | https://github.com/cryndal-software/cryndal-browser |
| Cryndal Tube | https://github.com/cryndal-software/skyble-tube |
| Cryndal Files | https://github.com/cryndal-software/cryndal-files |

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, app cards, how it is built, install steps |
| `browser.html` | Cryndal Browser: download box, screenshots, full feature list, requirements |
| `tube.html` | Cryndal Tube: features, install, intent API, licence |
| `files.html` | Cryndal Files: download box, screenshots, transfer modes, beta notes |
| `about.html` | Story, rules the apps follow, how they are built |
| `privacy.html` | Site and app privacy, in plain words |
| `404.html` | Not-found page (Cloudflare serves this automatically) |

## Files

- `assets/style.css` — the whole design. One file, no framework, no build step.
- `assets/logo.png` — brand mark, 256 px, transparent background.
- `assets/browser-icon.png`, `assets/tube-icon.png`, `assets/files-icon.png` — app icons.
- `assets/shots/1-4.png` — Cryndal Browser screenshots.
- `assets/shots/files-1-5.png` — Cryndal Files screenshots.
- `robots.txt`, `sitemap.xml` — update the sitemap when a page is added.

## Editing

No build. Edit a file, commit, push to `main`, and Cloudflare Pages deploys it.
GitHub Pages serves the same files from `main` at
https://cryndal-software.github.io/skyble/.

Canonical URLs, Open Graph tags and the Search Console verification meta tag
(`tIF-3J-3fwVs4ZSwPdp_gmtNhUbtHkVPebz_ugqJgPI`) live in the `<head>` of each
page. Keep them when editing.
