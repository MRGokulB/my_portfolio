# Portfolio context — keep this short

Coordinator checkout: `D:/FreeLance/Portfolio`. Parent workspace guidance: `D:/FreeLance/AGENTS.md`.

This setup branch adds collaboration tooling. It does not select or redesign a portfolio version. The coordinator must choose the intended existing UI branch before an editing task; do not assume `main` contains the newest approved design.

The inspected source uses React 19, Vite/Rolldown, React Router, Framer Motion and CSS. Three.js packages exist; their presence does not mean every current view uses WebGL. Inspect actual imports before changing an interaction. Do not migrate to Astro or replace the stack as an incidental task.

Read `README.md` for the current branch's routes, source map and checks. Common entry points include `src/data/portfolio.js`, `src/pages/`, `src/components/`, `src/styles/tokens.css` and `src/styles/globals.css`. Project-specific filenames vary between UI branches; the task must name actual files read by the coordinator.

Use `npm run dev` for the URL printed by Vite. Default base is `/my_portfolio/`; respect `vite.config.js` and deployment base handling. `dist/` is a tracked deployment snapshot: routine verification should build to an ignored session directory such as `.gravitas/sessions/agent-bridge/build`.

Existing checks include `npm run lint` and Vite build. The bridge's deterministic checks use Node argument arrays, for example `["node_modules/eslint/bin/eslint.js", "src/"]` and `["node_modules/vite/bin/vite.js", "build", "--outDir", ".gravitas/sessions/agent-bridge/build"]`. Install dependencies once in a worker worktree only when the task authorizes it; the bridge does not install them automatically.

Public résumé/project facts must remain accurate. Contact drafts must not claim delivery without a real sending service. Preserve native navigation, keyboard access, touch scrolling, responsive layouts and reduced motion. For visual changes, include a screenshot or exact design specification and check the actual browser output.

Keep new decisions in the relevant task/review. Update this file only for stable project facts; do not paste conversation history or all audit logs here.
