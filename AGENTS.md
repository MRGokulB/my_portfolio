# Portfolio agent instructions

Follow the parent workspace instructions. Read relevant source and preserve user changes.

For Codex/Antigravity collaboration, read `.agent-bridge/PROTOCOL.md` and the short `.agent-bridge/PROJECT.md`. The user wants Codex usage reserved for judgment, difficult debugging and final review; delegate well-specified implementation batches to the configured Antigravity worker when it is available. A tiny direct edit can cost less than dispatch/review overhead.

Use explicit task scopes and separate Git worktrees for editing. Never let both agents edit the same checkout concurrently. Worker results are proposals requiring executable checks and Codex review. Do not invent a connected worker, saved quota, model access or completed tests. Local setup is described in `.agent-bridge/README.md`; copyable prompts are in `.agent-bridge/PROMPTS.md`.

Do not alter the portfolio design or migrate frameworks merely to configure collaboration. The current branch is a tooling setup branch; select the intended portfolio version before assigning a website task. Build to an ignored session directory because `dist/` is a tracked deployment snapshot.
