# Gangaprasad Boddawar · Engineering field notes

A full-stack and AI engineering portfolio. The opening study follows a single JavaScript assignment: see how object references work, change a value, and run the line yourself. The project spreads that follow introduce Enclavia and Mane Mess. Work, experience, contact information, and the résumé are also accessible directly.

## Local review

This edition lives on `feat/portfolio-engineering-fieldnotes` in `D:\FreeLance\Portfolio-Archive`.

- [Development](http://127.0.0.1:3064/my_portfolio/)
- [Production preview](http://127.0.0.1:3067/my_portfolio/)

Start the development server from the worktree:

```powershell
npm run dev -- --host 127.0.0.1 --port 3064 --strictPort
```

To lint, rebuild, and serve a production preview without changing the tracked deployment snapshot:

```powershell
npm run lint
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/portfolio-fieldnotes/build
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 3067 --strictPort --outDir .gravitas/sessions/portfolio-fieldnotes/build
```

## Editing the edition

The homepage is composed from `FieldHome.jsx` (cover), `ScrollStudy.jsx` (lesson), and `FieldIndex.jsx` (production work and contact) in `src/components/optic/`. Their styles live in `src/styles/field-cover.css`, `scroll-study.css` and `field-index.css`. Project records are in `src/data/archivePortfolio.js`.

To review the lesson, follow the three chapters on desktop; then repeat at phone width and with reduced motion enabled. Change the example value and confirm both object references reflect it.

Previous editions: [Optical Bench](docs/V9-OPTICAL-BENCH.md) · [Contact Sheet](docs/PORTFOLIO-V8-README.md).
