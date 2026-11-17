# Portfolio agent instructions

Follow the parent workspace instructions. Read relevant source and preserve user changes.

Normal independent use is the default. Follow the user's request normally; do not require a task ticket, worker report or delegation for ordinary Codex or Antigravity work. The bridge is opt-in when the user requests it or continues a named bridge task. Its local mode switch must also be on before a worker can claim or run work.

For bridge work, read `.agent-bridge/PROTOCOL.md` and the short `.agent-bridge/PROJECT.md`. Codex coordinates/reviews and delegates bounded implementation to **Gemini 3.8 Flash High**, exact slug `gemini-3.8-flash-high`. No model fallback. A tiny direct edit can cost less than dispatch/review overhead.

During bridge work use explicit task scopes and separate Git worktrees for editing. Never let both agents edit the same checkout concurrently. Worker results are proposals requiring executable checks and Codex review. Do not invent a connected worker, saved quota, model access or completed tests. Local setup is described in `.agent-bridge/README.md`; copyable prompts are in `.agent-bridge/PROMPTS.md`.

Do not alter the portfolio design or migrate frameworks merely to configure collaboration. The current branch is a tooling setup branch; select the intended portfolio version before assigning a website task. Build to an ignored session directory because `dist/` is a tracked deployment snapshot.
