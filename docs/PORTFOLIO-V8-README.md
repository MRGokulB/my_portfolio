# Gangaprasad Boddawar — The Contact Sheet (V8)

The V8 portfolio is a photographic edit of Gangaprasad’s engineering work. Start with the portrait, choose a project on the light table, inspect a detail, then open the study. The Work directory also gives recruiters a direct route to all nine projects, with filters, an optional engineering perspective and links to available public work.

## Local review

Branch: `feat/portfolio-v8-contact-sheet`, worktree: `D:\FreeLance\Portfolio-Archive`. This edition is local. V7 is preserved on `feat/portfolio-v7-refined-motion`.

```powershell
cd D:\FreeLance\Portfolio-Archive
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 3058
```

Open **http://127.0.0.1:3058/my_portfolio/** for development. For a production preview, use these commands and open **http://127.0.0.1:3059/my_portfolio/**:

```powershell
node node_modules/vite/bin/vite.js build --outDir .gravitas/sessions/portfolio-v8/build
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 3059 --outDir .gravitas/sessions/portfolio-v8/build
```

## Edit the portfolio

- Identity, résumé, career and public URLs: `src/data/portfolio.js` and `src/data/archivePortfolio.js`.
- Case-study evidence, screenshots, live sites and source repositories: `src/data/projectStudies.js`.
- Homepage composition: `src/components/cinema/Cover.jsx` and `Reel.jsx`. Optimized local images live in `public/assets/cinema/`.
- Shared navigation and progressive page transitions: `src/components/archive/ArchiveLayout.jsx`. Inner routes: `src/pages/archive/`.
- [Art direction and references](docs/V8-CONTACT-SHEET.md) · [previous edition](docs/PORTFOLIO-V7-README.md).

Run `npm run lint` and the production build above. The responsive browser audit lives at `.gravitas/sessions/portfolio-v8/check.mjs`. It accepts `PORTFOLIO_URL`, `CHROME_PATH`, and `QA_PACKAGE` (an absolute package.json path from which `@playwright/test` and `axe-core` resolve). Build artifacts and review screenshots stay outside tracked `dist/`.
