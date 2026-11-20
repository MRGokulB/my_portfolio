# Gangaprasad Boddawar · An atlas of working systems

An editorial portfolio built around actual engineering artifacts. Examine public production screens and their build notes, change a JavaScript object through a shared reference, or trace a binary search to its result. The case studies have shareable evidence views. [Read the fifteen-site reference review](docs/REFERENCE-ATLAS.md).

## Local review

This edition lives on `feat/portfolio-specimen-atlas` in `D:\FreeLance\Portfolio-Archive`.

- [Development](http://127.0.0.1:3068/my_portfolio/)
- [Production preview](http://127.0.0.1:3069/my_portfolio/)

Start the development server from the worktree:

```powershell
npm run dev -- --host 127.0.0.1 --port 3068 --strictPort
```

To lint, rebuild, and serve a production preview without changing the tracked deployment snapshot:

```powershell
npm run lint
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/reference-atlas/build
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 3069 --strictPort --outDir .gravitas/sessions/reference-atlas/build
```

## Editing the edition

The homepage is composed from `FieldHome.jsx` (cover), `ScrollStudy.jsx` (lesson), `TreeStudy.jsx` (binary search), and `FieldIndex.jsx` (production work and contact) in `src/components/optic/`. Their styles live in `src/styles/field-cover.css`, `scroll-study.css`, `atlas.css`, and `field-index.css`. Project records are in `src/data/archivePortfolio.js`.

To review the lesson, follow the three chapters on desktop; then repeat at phone width and with reduced motion enabled. Change the example value and confirm both object references reflect it.

Previous editions: [Optical Bench](docs/V9-OPTICAL-BENCH.md) · [Contact Sheet](docs/PORTFOLIO-V8-README.md).
