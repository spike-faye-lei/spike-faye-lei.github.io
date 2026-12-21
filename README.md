# Hu Lei | Independent Developer

Official personal developer website, published with GitHub Pages at **https://spike-faye-lei.github.io/**.

## What is here

- A bilingual (English default, 简体中文) single-page portfolio for Hu Lei.
- Light and dark appearance, responsive desktop/mobile layouts, reduced-motion support and keyboard-visible focus.
- Real, crawlable homepage text; one shared URL for both languages, with client-side language and theme preferences stored only in the browser.
- SEO, Open Graph and Twitter metadata, JSON-LD, sitemap, robots.txt, web manifest, favicons and a custom 404 page.
- Native HTML, CSS and JavaScript only. No build step, package installation, external fonts, analytics, trackers or third-party scripts.

## Run locally

No build is required. Serve the repository root with any static file server, for example:

```powershell
python -m http.server 8080 --directory .
```

Then open `http://localhost:8080/`.

## Deployment

GitHub Pages serves the `main` branch from the repository root. `.nojekyll` keeps the files as plain static assets. Pushing to `main` triggers a new Pages build.

## Content provenance and boundaries

All project facts, figures and limitations come from the public [Engineering-Portfolio](https://github.com/spike-faye-lei/Engineering-Portfolio) repository as published on 2026-12-21. The screenshots in `assets/img/` are copies of approved public portfolio screenshots; their captions preserve the original emulator and synthetic-demo scope.

This site does not include private source code, model weights, datasets, prompts, configuration, credentials or a personal email address. Metrics are presented with their original scope — internal validation, PC evaluation, emulator demo or private audit copy — and are not general-world accuracy, retail-phone performance or production SLA claims.

## Structure

```text
.
├── index.html
├── 404.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   ├── img/                 # public Engineering-Portfolio screenshots
│   ├── favicon.svg
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── icon-512.png
│   └── og-card.png
├── robots.txt
├── sitemap.xml
├── site.webmanifest
└── .nojekyll
```

© 2026 Hu Lei. Site and project materials are original unless attributed.
