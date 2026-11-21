# Handoffs · Gangaprasad Boddawar

A portfolio for a full-stack and AI engineer in Nanded, India. The opening story follows a physical tiffin collection in Pune back through the Mane Mess application. The illustrated carrier links to three chapters. The local collection example demonstrates how a scan changes the record. The subscription and menu chapters use captures from the public service.

The project index gives direct access to all eight case studies, including Enclavia’s cloud delivery work and the interactive binary tree search in DSA Universe. The profile includes experience and education. The contact composer opens an email draft or copies it for the visitor.

## Local review

This edition lives on `feat/portfolio-handoff` in `D:\FreeLance\Portfolio-Handoff`.

- [Production preview](http://127.0.0.1:3074/my_portfolio/)
- [Development server](http://127.0.0.1:3073/my_portfolio/)
- [Mane Mess case, meal plan comparison](http://127.0.0.1:3074/my_portfolio/#/works/mane-mess?plate=plans)

```powershell
npm run dev -- --host 127.0.0.1 --port 3073 --strictPort
```

To build and serve this branch separately from the tracked deployment snapshot:

```powershell
npm run lint
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/handoff/build
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 3074 --strictPort --outDir .gravitas/sessions/handoff/build
```

With the preview running, `node .gravitas/sessions/handoff/verify.cjs` exercises the homepage workflow, work index, shareable views, contact flow and responsive layouts in Chrome. Set `QA_PACKAGE` to a package.json with `@playwright/test` and `axe-core` if the runner dependencies are in a separate checkout.

## Editing

- The cover and selected work live in `src/components/optic/FieldHome.jsx`. The interactive workflow is in `HandoffTrace.jsx`, with shared chapter definitions in `src/data/handoffSteps.js`.
- `src/data/maneEvidence.js` holds the public application images and captions. The steel carrier in `public/assets/handoff/` is an original generated editorial illustration.
- The inner routes are in `src/pages/archive/`. The edition styles live in `src/styles/handoffs.css` and `src/styles/handoff-pages.css`.
- [Read the fifteen-site design review](docs/REFERENCE-ATLAS.md). The reference screenshots belong to the research dossier. The portfolio ships its own artwork and project evidence.
