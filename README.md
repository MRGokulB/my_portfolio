# Gangaprasad Boddawar / Open Archive

A complete portfolio organized around the work and what went into it. An original layered cobalt cover opens into an actual Enclavia artifact. The Experience / Engineering lens exposes project contributions inside the same surface. A graphite learning spread, an unequal product/private-record pairing, the complete work index, About, Contact and nine studies continue one visual system.

This version lives on **`feat/portfolio-v7-open-archive`**, at **`D:\FreeLance\Portfolio-Archive`**. V6 remains in `Portfolio-Signal` on `feat/portfolio-v6-signal-studio`; the original checkout and business websites are preserved. No public deployment or remote push was performed.

## Review locally

The current production preview is **http://127.0.0.1:3042/my_portfolio/**. Development runs at **http://127.0.0.1:3040/my_portfolio/**. Open this new worktree to edit V7; the original Portfolio folder still contains the preserved coordinator branch.

```powershell
cd D:\FreeLance\Portfolio-Archive
npm install
npm run dev -- --host 127.0.0.1 --port 3040
```

Use the persistent Folio / Index / About / Contact navigation. On the Folio, scroll or use Skip to the folio to reach the featured project. Switch Experience / Engineering on work routes. The Index filters nine real projects; mouse hover or keyboard focus updates the preview, and activating a project opens its study. Phone studies use a native project-register disclosure.

## Motion and 3D

Native scroll moves the cover typography, original monogram artwork, project plane and contribution account through different bounded transforms. A brief route curtain connects pages. Essential links and content remain ordinary HTML.

The featured artifact uses a real subdivided Three.js plane with a curved corner and bounded pointer response. It loads only when the artifact approaches the viewport, renders on demand, stops when settled or offscreen, and caps DPR at 1.5. Its separate scene bundle is approximately 235 kB gzip. Phones start flat and offer explicit depth opt-in. Flat view, reduced motion, unavailable WebGL and actual context loss preserve the image, lens and navigation. There is no external model, HDR, autoplay audio or scroll hijack.

React 19, Motion, R3F and Three.js were already installed and sufficient. No new production dependency or paid template was required. Barlow Condensed / DM Sans load from Google Fonts with system fallbacks. The delivery artwork is a 160 kB WebP; its original transparent PNG is retained as a source asset. It is brand illustration, never project evidence.

## Content and editing

- `src/data/portfolio.js`: original identity, career, education and links.
- `src/data/projectStudies.js`: nine study records, real contribution/choices and source/live destinations.
- `src/data/archivePortfolio.js`: V7 ordering, concise contribution notes, portrait and artwork.
- `src/components/archive/`: shared layout, lens state, home chapters, layered intro and lazy scene.
- `src/pages/archive/`: Work, About, Contact and studies.
- `src/styles/archive.css`, `archive-pages.css`: active design system and responsive compositions.

Six projects have public-site captures. Proposal Capture uses a labelled supplied system overview. Other private work uses written evidence. Generic GitHub profile links are not presented as repositories. Existing resume/data disagreements remain unresolved; no new numerical achievements, client quotes or credentials were invented.

Contact validates and opens an encoded draft in the visitor's email app. It does not store or send a message. Copy failure has a visible recovery path. Without JavaScript, the page retains identity, resume and email access.

## Validation and research

```powershell
npm run lint
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/portfolio-v7/build
node node_modules/vite/bin/vite.js preview --outDir .gravitas/sessions/portfolio-v7/build --host 127.0.0.1 --port 3042
```

With that preview running, execute `node .gravitas/sessions/portfolio-v7/runtime-audit.mjs` in another terminal. `PORTFOLIO_URL` can override the target. The harness uses the existing workspace Playwright/axe installation and local Chrome; its absolute paths are recorded in source. Isolated output preserves the tracked `dist/` deployment snapshot.

- [Design direction](docs/PORTFOLIO-V7-DIRECTION.md)
- [Deep reference audit: historical and 2026 Awwwards sites](docs/V7-REFERENCE-AUDIT.md)
- [Independent rendered visual review](docs/V7-VISUAL-REVIEW.md)
- [Final validation and provenance](.gravitas/sessions/portfolio-v7/AUDIT.md)

Gravitas and Shrut UI/UX immersive govern implementation; Hallmark and the previously reviewed Pro Max guidance supplement the custom direction. References inform principles rather than copied assets or layouts. No award is claimed or guaranteed.

Gemini **3.8 Flash High** authored the bounded five-file supporting-page draft through the local bridge. Codex independently checked and refined it, authored the home/3D/shared system, and tested the integrated site. Normal use of both tools remains available. Worker acceptance and final verification are recorded in the audit.

[Preserved V6 README](docs/PORTFOLIO-V6-README.md) documents the previous version.
