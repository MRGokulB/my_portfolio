# Use Codex for judgment and Antigravity for implementation

This is a small file mailbox plus an optional launcher for the official Antigravity CLI. It does not transfer subscriptions, replace Codex's native subagent provider or control an existing IDE chat. No API key, cloud endpoint, daemon or additional npm dependency is required for the manual workflow.

Installed local findings on 17 November 2026: Antigravity desktop/IDE and a `gemini` command are present. `agy` was not found on PATH or in its documented Windows install directory. Personal account authentication, model availability and subscription funding have not been tested here. See VERIFICATION.md for observed checks.

## Daily workflow

1. Give Codex the outcome you want, with `.agent-bridge/PROMPTS.md`'s coordinator instruction. It inspects the relevant code and prepares one bounded task.
2. Codex runs `node .agent-bridge/bridge.mjs run <id>` when the official CLI is configured. Otherwise open the specified worktree in Antigravity and paste the worker prompt. Both modes use the same task/report contract.
3. The worker implements and reports. Codex reads the report/diff and runs `verify`; it reviews visual/behavioral evidence where needed, then records acceptance and integrates the code. Work is never accepted just because the worker says it is complete.

## Try the manual route first

From a clean coordinator checkout in PowerShell:

```powershell
cd D:\FreeLance\Portfolio
node .agent-bridge/bridge.mjs doctor
node .agent-bridge/bridge.mjs prepare .agent-bridge/examples/portfolio-inventory.json
node .agent-bridge/bridge.mjs prompt p001
```

The initial `p001` is a read-only inventory, not a redesign. If it already exists, use `status` and its generated prompt; preparation never overwrites a task. Paste the prompt into Antigravity in the exact task workspace. The worker uses the generated `claim` and `submit` commands. It writes its own report inside its ignored `.agent-bridge/local/`, then the helper copies it to the coordinator mailbox.

Back in Codex:

```powershell
node .agent-bridge/bridge.mjs status
node .agent-bridge/bridge.mjs verify p001
```

After genuinely reviewing the report and evidence, Codex writes `.agent-bridge/local/p001/coordinator-review.md` and runs:

```powershell
node .agent-bridge/bridge.mjs accept p001 .agent-bridge/local/p001/coordinator-review.md
```

## Isolate editing work

First choose the intended portfolio UI branch; this tooling branch does not establish which design is approved. Commit/preserve coordinator changes using the existing authorization. Create a separate worker worktree from the chosen baseline, for example:

```powershell
git worktree add -b worker/gemini-portfolio ../Portfolio-Gemini HEAD
```

Open `D:\FreeLance\Portfolio-Gemini` in Antigravity. Copy and fill `examples/edit-task.json`, using exact existing paths and a concrete screenshot/specification. Store the filled spec in ignored `local/`, then prepare it. An editing task is rejected if it targets the coordinator checkout. All tasks require a clean initial worktree and stay on the recorded branch/commit.

Install dependencies once in a persistent worker worktree when authorized/needed. The worktree is useful for a coherent feature batch; avoid making hundreds of tiny worktrees or reinstalling dependencies for every CSS change. Once accepted, the coordinator reviews and commits/merges the worker branch. Keep merging/rebasing and a new baseline between tasks deliberate; the bridge performs no Git mutation itself.

## Enable automatic dispatch with your subscription

The current official Windows installer is linked from [Google's quickstart](https://antigravity.google/docs/getting-started?tab=cli). Its documented PowerShell command is:

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

This setup did not run that installer or change global settings. After installing, start `agy` interactively, use your **personal Google Account** and complete workspace trust/setup. Run `agy models`; use the exact account-available Flash slug, not a guessed name or an IDE reasoning label. Google's current documentation lists `gemini-3.8-flash-medium` and `gemini-3.8-flash-high`, but your available model list is authoritative. The user's “2.8 Flash” label has not been assumed to be a valid slug.

Set AI Credit Overages to **Never**. The CLI documents `useG1Credits: false` in `%USERPROFILE%\.gemini\antigravity-cli\settings.json`. Preserve unrelated settings when changing it. Do not configure a Gemini API key, direct `modelProvider: "gemini"`, Google Cloud/ADC or pay-as-you-go authentication for this subscription workflow. Antigravity's account quota remains separate from ChatGPT/Codex usage; subscribed usage is finite and account-dependent.

Copy `config.example.json` to `.agent-bridge/local/config.json`. Set `model` to the exact listed slug and set the two confirmation booleans to true only after actually checking personal sign-in and disabled overages. `cli` can be the absolute `agy.exe` path; the default Windows location is `%LOCALAPPDATA%\agy\bin\agy.exe`. No credentials belong in this file.

The launcher requires those confirmations and removes common API/ADC environment variables only from its child process. **It cannot independently prove account funding or override account billing settings.** It does not read tokens, silently enable paid fallback, or change global authentication. The model is pinned per run; the CLI binary version is not frozen. `doctor` reports its detected version; confirm current flags when updating.

Configure scoped tool permissions for the worker via `agy`'s interactive `/permissions` and current official guidance. File grants and the agreed lint/build commands should match the task/worktree. Auto/accept-edits modes can reduce interruptions where supported; this helper does not add `--dangerously-skip-permissions`. Headless soft-denied tools can still exit successfully, so the launcher checks diagnostics and Codex runs independent checks.

Then use:

```powershell
node .agent-bridge/bridge.mjs run p001
node .agent-bridge/bridge.mjs verify p001
```

`run` starts one separate CLI conversation with a timeout; it does not poll the model, resume an unrelated chat or auto-accept its response. A blocked/manual task can be retried at most twice, after diagnosis changes. Reuse an ID only through supported state transitions; create a new task for changed scope or an accepted task.

## Recovery and limitations

`status` includes task states and the exclusive lock owner/time/PID. A manual worker can use `block <id> "reason"` when it cannot proceed. If a worker crashes, first stop the actual IDE/CLI work and inspect leftover processes and partial source changes. The coordinator may then run:

```powershell
node .agent-bridge/bridge.mjs recover p001 "worker-stopped: closed the worker, checked processes and preserved its diff"
```

Recovery is explicit, never based on a dead manual claim PID alone. The helper refuses to recover a still-active CLI launcher. The coordinator must also check any surviving child CLI processes. It never resets, deletes or reverts worker source changes.

The task files are local and ignored. They do not automatically synchronize across machines or wake idle IDE chats. Both coding clients must have access to the coordinator mailbox for the manual commands. If client sandbox settings disallow that shared path, grant the exact mailbox/helper path or run the handoff commands yourself; do not disable containment globally just to share a report.

For a different project, copy the toolkit/pointers, update PROJECT.md and task paths/checks, and inspect that repository's instructions. Do not copy résumé content, private records, unrelated logs or authentication between projects.

## Official sources checked

- [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents): provider inheritance and the overhead of additional native agents.
- [Antigravity headless execution](https://antigravity.google/docs/cli/headless/): model selection, JSON, timeouts and soft-denied permissions.
- [Authentication](https://antigravity.google/docs/install?tab=cli): personal OAuth, shared local authentication and separate API/Cloud routes.
- [Plans and overages](https://antigravity.google/docs/plans/), [CLI settings](https://antigravity.google/docs/cli/reference): finite plan quota, credit overages and `useG1Credits`.
- [Rules](https://antigravity.google/docs/rules/): shared AGENTS.md/GEMINI.md discovery; explicit relevant nested instructions.

These sources describe supported capabilities; they do not verify your current account entitlement. This project adapter is our implementation, not an official cross-provider Codex integration.
