# Gangaprasad Boddawar — The Optical Bench

An interactive engineering portfolio. On the bench, choose Interface, Logic or Delivery. The instrument changes along with the project and engineering decision it represents. Work, About, Contact and the résumé are accessible without operating the instrument.

**V9:** `feat/portfolio-v9-optical-bench` in `D:\FreeLance\Portfolio-Archive`. The Contact Sheet is preserved at `317c6af` on `feat/portfolio-v8-contact-sheet`.

## Local review

Development: http://127.0.0.1:3064/my_portfolio/ · Production preview: http://127.0.0.1:3065/my_portfolio/.

```powershell
cd D:\FreeLance\Portfolio-Archive
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 3064
```

To rebuild and serve the production preview, run these in the worktree:

```powershell
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/portfolio-v9/build
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 3065 --outDir .gravitas/sessions/portfolio-v9/build
```

The home, instrument and evidence viewer live in `src/components/optic/`. Colors, type and responsive layouts live in `src/styles/optic-*.css`. Project/career records live in `src/data/`; inner routes are in `src/pages/archive/`. The stills in `public/assets/optic/` are real renders of the instrument, one for each mode.

Run `npm run lint` and the production build. With the preview running, run `node .gravitas/sessions/portfolio-v9/check.mjs`. Set `QA_PACKAGE` to the absolute package.json of a package with Playwright and axe-core; Chrome is required.

[Design and worker notes](docs/V9-OPTICAL-BENCH.md) · [V8 edition](docs/PORTFOLIO-V8-README.md)
