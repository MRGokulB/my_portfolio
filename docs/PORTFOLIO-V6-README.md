# Gangaprasad Boddawar | The whole path

Version 6 connects the interface, intelligence and delivery sides of the work through a continuous cobalt path. It is a complete multi-page portfolio: a real Three.js process sculpture, a working editorial project index, a delivery map, large public project captures, a portrait and practice page, filterable Work, Contact, and nine project studies.

The whole-site direction was defined before implementation in [PORTFOLIO-V6-DIRECTION.md](docs/PORTFOLIO-V6-DIRECTION.md). This version lives on **`feat/portfolio-v6-signal-studio`**, in the local worktree **`D:\FreeLance\Portfolio-Signal`**. Version 5 remains on `feat/portfolio-v5-full-picture`; Version 4 and earlier snapshot branches remain intact. The original `Portfolio` checkout is preserved.

## Run locally

```powershell
npm install
npm run dev
```

Run these commands from `D:\FreeLance\Portfolio-Signal`. Open **http://localhost:3000/my_portfolio/**, or the URL Vite prints. The current production preview is **http://127.0.0.1:3032/my_portfolio/**. Routes use the existing hash router: Home, Work, About, Contact, and `/works/:slug` for project studies. No deployment or remote push is part of this work.

## Design and interaction

The user-selected palette uses light porcelain, graphite, cobalt and metallic apertures. Reddit Sans display and Figtree body serve the full site. Roles and additional surface colors are reusable CSS tokens. The layout changes composition by chapter rather than repeating a card grid. Public captures and the supplied portrait provide visual evidence; the process sculpture and delivery map are labelled illustrative explanations.

The custom scene uses actual open, beveled extrusions and a continuous ribbon. Extract, Retrieve, Queue and Compile selection changes the selected aperture's height, scale, tone and path marker, alongside readable native explanations. Pointer and native-scroll response is bounded. Motion also connects the reading progress, selected preview and panoramic image; essential content is visible before animation.

The Three.js/R3F module loads separately. Rendering runs on demand and stops when the interaction settles; DPR is capped at 1.5. Local studio lightforms supply reflections. Mobile starts with a static process graphic and offers explicit 3D opt-in. Reduced motion, unavailable WebGL2 and context loss retain the same native controls and explanations. The 3D chunk is about 254 kB gzip, so it remains lazy and optional on phones. There is no autoplay, scroll lock, external model, HDR download, paid visual provider, or API key.

## Edit the content

- `src/data/portfolio.js`: original identity, projects, links, career, and education records.
- `src/data/projectStudies.js`: nine studies with contribution, problem, choices, evidence labels, and actual source/live links.
- `src/data/signalPortfolio.js`: identity, trace stages, featured project IDs and career selection.
- `src/components/signal/SignalHome.jsx`: seven home chapters and project selector.
- `src/components/signal/PathSculpture.jsx`: lazy scene host, native controls and static/failure states.
- `src/components/signal/WholePathScene.jsx` and `pathGeometry.js`: actual WebGL geometry, studio materials, lighting, resource cleanup, and demand rendering.
- `src/pages/AboutPage.jsx`, `ProjectPage.jsx`, `src/components/Layout.jsx`: supporting page compositions, navigation and footer.
- `src/styles/tokens.css`: reusable colors, typography, spacing, and motion roles.
- `src/styles/signal.css`, `signal-about.css`: V6 design roles and whole-site refinement, loaded after the preserved base styles.

Six projects have public-site captures and live links. Proposal Capture has a clearly labeled supplied system overview. Two private projects use written notes. A generic GitHub profile is never presented as a project repository. The original résumé and data are preserved; their earlier disagreements about dates, grades, and experience duration remain unresolved, so no new numerical claims or credentials were added.

Contact validates the form and opens an encoded draft in the visitor’s email app. The visitor reviews and sends it there; this site does not transmit or store the message. Clipboard failure has a visible recovery message. Fonts load from Google Fonts with system fallbacks. The no-JavaScript page retains identity, résumé, and contact.

## Checks

```powershell
npm run lint
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/portfolio-v6/build
node .gravitas/sessions/portfolio-v6/geometry-check.mjs
node node_modules/vite/bin/vite.js preview --outDir .gravitas/sessions/portfolio-v6/build --host 127.0.0.1 --port 3032
```

The isolated build keeps the repository’s tracked `dist/` deployment snapshot intact. `npm run build` retains its normal deployment behavior.

With the preview running, execute `node .gravitas/sessions/portfolio-v6/runtime-audit.mjs` in another terminal. The browser audit uses the existing workspace Playwright/axe installation and installed Chrome; paths are recorded in its header. `PORTFOLIO_AUDIT_URL` can override the preview URL. Audit evidence, source provenance, decisions and limitations are recorded in [.gravitas/sessions/portfolio-v6/AUDIT.md](.gravitas/sessions/portfolio-v6/AUDIT.md). Headless checks do not establish physical-phone GPU performance.

## Skills and references

The primary workflow uses Gravitas, Hallmark’s custom direction, and the adaptive Shrut UI/UX skill. Reviewed Impeccable, Taste Skill, Hue, and AI Design Skills references inform proof-first hierarchy, a reusable token system, and restrained motion. Official Three.js/R3F and Motion guidance governs the implementation; community skills were cross-checked against those primary sources. These are selected techniques within one design system, not a claim that every external CLI was installed or run.

See [the V6 references](.gravitas/sessions/portfolio-v6/sources.json) for the Awwwards, ThreeUI, React Bits, Annnimate and official technical sources. No paid component, template or React Bits source was copied. The original implementations use the installed React, Motion and R3F stack. The previously updated local `shrut-uiux` skill remains at version 2.0.0.

Gemini **3.8 Flash High** implemented the bounded six-file UI draft through the local bridge, with independent lint/build verification. Codex then revised the composition, authored the geometry and About page, corrected content/accessibility/lifecycle defects, integrated and tested the final site. Normal independent use of both applications remains available; the bridge does not replace Codex's native provider. Worker provenance is in the V6 audit.
