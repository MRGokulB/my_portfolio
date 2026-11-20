# Gangaprasad Boddawar · An atlas of working systems

An editorial portfolio built around actual engineering artifacts. Follow Mane Mess from the welcome screen to its menu and meal plans, inspect an enterprise frontend’s delivery notes, or trace a binary search to its result. The case studies have shareable evidence views. [Read the fifteen-site reference review](docs/REFERENCE-ATLAS.md).

## Local review

This edition lives on `feat/portfolio-mane-mess` in `D:\FreeLance\Portfolio-Archive`.

- [Development](http://127.0.0.1:3072/my_portfolio/)
- [Production preview](http://127.0.0.1:3071/my_portfolio/)

Start the development server from the worktree:

```powershell
npm run dev -- --host 127.0.0.1 --port 3072 --strictPort
```

To lint, rebuild, and serve a production preview without changing the tracked deployment snapshot:

```powershell
npm run lint
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/mane-showcase/build
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 3071 --strictPort --outDir .gravitas/sessions/mane-showcase/build
```

## Editing the edition

The homepage is composed from `FieldHome.jsx` (cover), `ManeStudy.jsx` (Mane Mess application walkthrough), `TreeStudy.jsx` (binary search), and `FieldIndex.jsx` (production work and contact) in `src/components/optic/`. Their styles live in `src/styles/field-cover.css`, `scroll-study.css`, `atlas.css`, and `field-index.css`. Project records are in `src/data/archivePortfolio.js`.

Desktop scroll connects each chapter with its screenshot. Mobile and reduced-motion layouts place each image beside its explanation. A URL such as `#/works/mane-mess?plate=menu` restores the corresponding public screenshot.

With the preview running, `node .gravitas/sessions/mane-showcase/verify.cjs` checks the walkthrough, share links and project index in Chrome. The script resolves `@playwright/test` and `axe-core` from this project or from the `package.json` named by the `QA_PACKAGE` environment variable.

Previous editions: [Optical Bench](docs/V9-OPTICAL-BENCH.md) · [Contact Sheet](docs/PORTFOLIO-V8-README.md).
