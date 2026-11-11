# Gangaprasad Boddawar | Full stack. Full picture.

Version 5 presents the portfolio as a product exhibition. A real Three.js gallery leads with Enclavia, JavaScript Universe, and Mane Mess, followed by readable project contributions, engineering choices, career history, and contact. All nine projects have individual studies.

The design direction and the recruiter journey were defined before implementation in [DESIGN.md](DESIGN.md). This version lives on `feat/portfolio-v5-full-picture`. Version 4 remains at `a64df61` on `feat/portfolio-v4-project-explorer` and `snapshot/portfolio-v4-current-2026-11-10`. Earlier snapshot branches remain intact.

## Run locally

```powershell
npm install
npm run dev
```

Open **http://localhost:3000/my_portfolio/**, or the URL Vite prints. Routes use the existing hash router: Home, Work, About, Contact, and `/works/:slug` for project studies. No deployment or remote push is part of this work.

## Design and interaction

The user-selected palette uses light porcelain surfaces, graphite typography, cobalt actions, and silver-gray gallery frames. A lighter blue focus role remains visible on dark graphite bands. Reddit Sans display and Figtree body serve the full site. Real project captures carry the visual evidence.

The gallery uses continuous rounded extrusions, separately mapped screenshot textures, soft lighting, bounded mouse response, and restrained native-scroll response. Project selection moves the actual chosen product to the front. Native buttons, ordinary links, and readable project studies remain outside Canvas.

The Three.js/R3F module loads separately. Rendering runs on demand and stops when the interaction settles; DPR is capped at 1.5. There is no autoplay, scroll lock, external model, HDR download, paid visual provider, or API key. Reduced motion and static view retain the real selected capture. A capability check avoids initializing the renderer without WebGL2; context loss also returns to that capture. Essential information and actions remain usable independently of 3D.

## Edit the content

- `src/data/portfolio.js`: original identity, projects, links, career, and education records.
- `src/data/projectStudies.js`: nine studies with contribution, problem, choices, evidence labels, and actual source/live links.
- `src/components/sections/Hero.jsx`: gallery host, project controls, loading/failure/static states.
- `src/components/visuals/ProductGalleryScene.jsx` and `galleryGeometry.js`: actual WebGL geometry, materials, lighting, resource cleanup, and demand rendering.
- `src/styles/tokens.css`: reusable colors, typography, spacing, and motion roles.
- `src/styles/globals.css`, `work-v5.css`, `inner-v5.css`: shared exhibition, project studies, and supporting routes.

Six projects have public-site captures and live links. Proposal Capture has a clearly labeled supplied system overview. Two private projects use written notes. A generic GitHub profile is never presented as a project repository. The original résumé and data are preserved; their earlier disagreements about dates, grades, and experience duration remain unresolved, so no new numerical claims or credentials were added.

Contact validates the form and opens an encoded draft in the visitor’s email app. The visitor reviews and sends it there; this site does not transmit or store the message. Clipboard failure has a visible recovery message. Fonts load from Google Fonts with system fallbacks. The no-JavaScript page retains identity, résumé, and contact.

## Checks

```powershell
npm run lint
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/portfolio-v5/build
node .gravitas/sessions/portfolio-v5/runtime-audit.mjs
node .gravitas/sessions/portfolio-v5/design-audit.mjs page
```

The isolated build keeps the repository’s tracked `dist/` deployment snapshot intact. `npm run build` retains its normal deployment behavior.

The browser audit uses an existing Playwright installation and Chrome. Its default local module path can be overridden with a positional absolute path; inspect the script header for the argument. It owns and closes its temporary production preview. The design audit uses the workspace Hallmark installation. Audit evidence, source provenance, decisions, and limitations are recorded in [.gravitas/sessions/portfolio-v5/AUDIT.md](.gravitas/sessions/portfolio-v5/AUDIT.md).

## Skills and references

The primary workflow uses Gravitas, Hallmark’s custom direction, and the adaptive Shrut UI/UX skill. Reviewed Impeccable, Taste Skill, Hue, and AI Design Skills references inform proof-first hierarchy, a reusable token system, and restrained motion. Official Three.js/R3F and Motion guidance governs the implementation; community skills were cross-checked against those primary sources. These are selected techniques within one design system, not a claim that every external CLI was installed or run.

See [the original reference provenance](.gravitas/sessions/portfolio-v3/references/sources.json) and [the current technical sources](.gravitas/sessions/portfolio-v5/sources.json). ThreeUI’s public gallery was used for visual reference; no paid component or template was copied. The previously updated local `shrut-uiux` skill remains at version 2.0.0 and does not require another global update for this design.
