# Gangaprasad Boddawar — Project Stories portfolio

Version 4 connects three spatial explanations to real projects: Enclavia's system map, Proposal Capture's document workflow, and JavaScript Universe's closure walkthrough. Selecting a project changes the actual scene, explanation, and real screenshot. Native CSS 3D and Framer Motion provide restrained depth and meaningful transitions.

Version 3 is preserved at `9b18217` on `snapshot/portfolio-v3-stack-2026-11-10`. This version lives on `feat/portfolio-v4-project-explorer`. The v1 and v2 snapshot branches remain available.

## Run locally

```powershell
npm install
npm run dev
```

Open the URL printed by Vite, normally **http://localhost:3000/my_portfolio/**. Home, Work, About, and Contact retain their existing hash routes.

## Checks

```powershell
npm run lint
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/portfolio-v4/build
```

The custom output directory avoids overwriting the repository's tracked `dist/` deployment snapshot. `npm run build` still produces the normal deployment build when intended.

The Chromium audit accepts an installed Playwright module path:

```powershell
node .gravitas/sessions/portfolio-v4/production-smoke.mjs C:/path/to/playwright/index.mjs
node .gravitas/sessions/portfolio-v4/explorer-audit.mjs C:/path/to/playwright/index.mjs
```

The first script starts a temporary production preview on port 4174, checks routes, keyboard and pointer interactions, project filters, grid/list layouts, contact behavior, responsive widths, reduced motion, touch scrolling, and axe accessibility, then closes the preview. It downloads pinned axe-core 4.10.3 and fails explicitly if that engine cannot load. The second uses port 4176 to inspect all three projects and every step, including actual content visibility and text containment. Evidence JSON is saved beside the scripts; screenshots and builds are ignored.

To check a running development server, use `audit.mjs` with the same Playwright argument. It defaults to `http://localhost:3000/my_portfolio/`; override with `PORTFOLIO_URL`.

## Editing the portfolio

- `src/data/portfolio.js`: identity, projects, links, career history, and education.
- `src/data/projectGroups.js`: project filter categories.
- `src/data/projectStories.js`: project mappings, capability explanations, manual steps, and the teaching snippet.
- `src/components/visuals/ProjectExplorer.jsx`: the system map, pipeline, closure example, node selection, perspective, and flat view.
- `src/styles/tokens.css`: color, typography, spacing, and motion roles.
- `src/styles/globals.css`: shared layouts and component styling.
- `src/styles/project-explorer.css`: spatial node geometry and responsive story layouts.

The hero uses CSS perspective, rounded depth contours, selected-node elevation, SVG connections, and bounded pointer rotation. Project and node controls are native buttons. Flat view retains all information; reduced motion removes travel and drag rotation. Touch keeps native vertical scrolling. The runtime example actually changes its visible call frames, retained binding, source highlight, and result. No autonomous animation loop or WebGL context is required. Existing Three.js dependencies remain available without being imported into the v4 production bundle.

The scenes are explanatory sketches based on supplied project descriptions and technology lists. They are not live telemetry or verified deployment topology. The closure snippet is explicitly a simplified teaching example.

Scrolling remains native. Section movement runs once and stays visible throughout; reduced motion removes translated effects. All essential routes remain available without interacting with the 3D object. A basic name, contact, and résumé fallback remains when JavaScript is disabled.

Seven projects have real website captures. The two projects without a public URL use explicitly labeled system overviews. Screenshots show the available public sites at capture time, not a claim that every current detail was authored by this portfolio's owner.

The contact form validates its fields and opens a prefilled draft in the visitor's email app. The visitor must send the draft; the site does not transmit or store messages. Fonts load from Fontshare and Google Fonts with system fallbacks. No paid visual provider, API key, model download, or generated video is needed.

## Design sources and local skill

The custom direction applies selected guidance from [Impeccable](https://impeccable.style/), [Taste Skill](https://www.tasteskill.dev/), [Hallmark](https://usehallmark.com/), [Hue](https://hueapp.io/), and [AI Design Skills](https://github.com/elayadesign/ai-design-skills). [ThreeUI's recent gallery](https://threeui.com/browse?sort=recent) informed the balance between a spatial focal point and quiet navigation. No ThreeUI package, paid source, or template was copied into this implementation.

The workspace skill at `D:/FreeLance/.agents/skills/shrut-uiux/SKILL.md` was updated to version 2.0.0. It now chooses standard, clean, professional, minimal, or immersive treatment from the actual brief and preserves an existing design system for scoped edits. Before/after copies are retained with the v3 design references; the active skill is outside this repository.

See [the design specification](.gravitas/sessions/portfolio-v4/DESIGN.md), [source provenance](.gravitas/sessions/portfolio-v3/references/sources.json), and [the audit](.gravitas/sessions/portfolio-v4/AUDIT.md) for decisions, verification, and limitations.

## Deployment

The existing Vite configuration uses `/my_portfolio/` by default and `/` when `VERCEL` is set. Local assets and résumé links respect that base. This redesign is local only; no deployment or remote push was performed.
