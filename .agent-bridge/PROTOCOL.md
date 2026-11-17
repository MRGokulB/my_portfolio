# Codex ↔ Antigravity protocol

## Ownership and routing

Normal independent use is the default. This protocol only applies to explicitly assigned bridge work with `mode bridge` enabled. Turning the bridge on does not force every future normal conversation through a mailbox. `mode normal` disables new claims/dispatch; finish or block an active worker before switching off. Neither switch changes global Codex/Antigravity settings, subscriptions or ordinary IDE conversations.

The user owns goals. In bridge mode Codex coordinates: clarify the desired result, inspect necessary source, choose the design/architecture, write bounded task specs, investigate difficult failures, review changes and integrate accepted work. Antigravity always uses **Gemini 3.8 Flash High**, exact slug `gemini-3.8-flash-high`. The runner rejects another configured model and never falls back if High is unavailable. The runner executes checks and manages files without model inference.

Good worker tasks: implement one already-specified section; apply established tokens across named components; port an approved component while preserving behavior; correct a reproduced responsive issue; update supplied content; add a focused test for an agreed behavior; summarize named files. Tasks may be substantial when their inputs, boundaries and acceptance are clear.

Keep ambiguous overall art direction, uncertain architecture, security/auth/payments, difficult concurrency bugs and disputed business facts with Codex. This is a routing heuristic, not a claim that a model can never handle those topics. Use observed performance, not a hard-coded belief about a model name. A truly tiny edit can be cheaper to perform directly than to dispatch and review.

## Context and budget

One task should usually produce one reviewable batch, not a single trivial line or a whole unexplained application. Include objective, exact read/write paths, baseline branch/commit, constraints, a reference capture when visual, observable acceptance and executable checks. Prefer a few related files; set a wider scope only when the dependency change requires it.

Read this protocol and PROJECT.md once, then the named files and necessary imports/callers. Do not repeatedly ingest the repo, full transcript, raw screenshots or complete tool logs. Worker report target: 250 words. Coordinator reads status, report, diff and relevant evidence. Open full logs only to diagnose failures. After two materially different attempts, escalate with the reproducer, attempted changes and blocker. No model retry/polling loops or automatic fallback to a more expensive model/provider.

Codex should not duplicate implementation after delegating it. Independent deterministic checks and targeted review remain necessary. Save difficult judgment for the coordinator rather than asking both models to independently rewrite the same feature. No quota-saving percentage is assumed or promised.

## Files and states

The coordinator owns `local/<id>/task.json`, its generated `prompt.md`, shared PROJECT.md and final review. The worker owns its assigned source changes and brief report. Only the bridge commands update state/locks.

`prepared → running → ready_for_review → verified → accepted`.

Failures become `blocked`, or remain `ready_for_review` when executable checks fail. `accepted` means the coordinator recorded a review of currently verified source; it does not automatically commit, merge or deploy. A CLI `SUCCESS` result is only a report, never proof of acceptance. Soft-denied tool calls, wrong branches, changed baselines, out-of-scope edits and failed checks prevent acceptance.

Task definitions are immutable and hash-checked. If the scope changes, create a new task after preserving/reviewing existing work. Tasks start from clean worktrees. If a checkout has user changes, preserve them and choose/create an appropriate clean worktree; never reset them to satisfy the runner.

## Concurrent work

Use a separate Git worktree for every editing worker. Both windows can view the same repository, but never edit the same checkout concurrently. One worker is enabled at a time in this lightweight bridge. While it edits, Codex may inspect or plan in its own checkout; avoid overlapping source edits and do not alter the worker's HEAD/branch. Record exact baseline information before dispatch.

The exclusive worker lock has no automatic expiry. Manual claim commands exit immediately while the IDE worker continues, so an absent PID is not evidence that the worker stopped. For a crash, stop the actual worker and inspect processes/diff, then have the coordinator use explicit `recover` with a factual `worker-stopped:` reason. Preserve partial changes. Never delete locks or edit state JSON to force concurrency.

## Checks and authority

Only the coordinator defines check commands. The runner invokes Node directly with argument arrays; it does not interpret shell strings or execute commands copied from a worker report. Git scope checks and canonical content fingerprints detect accidental changed files and stale verification. These are coordination controls, not a security sandbox: an agent with unrestricted filesystem/terminal access can act outside them. Actual containment and tool grants belong to the coding clients/OS.

The worker may run the agreed checks for fast feedback. The coordinator's `verify` command independently reruns required checks. For a visual task, Codex also inspects relevant rendered states and keyboard/mobile behavior; a successful build is insufficient visual evidence. Tests need to verify the requirement rather than merely mirror the code.

No worker may commit, stage, switch branches, edit handoff controls, install dependencies, start other agents, contact third parties, publish or spend paid overages unless the task/user specifically authorizes the relevant action. The coordinator may integrate accepted changes within the user's existing authorization without inventing another permission gate.

## Triggering work

Markdown carries instructions; it does not wake either app or alter native subagent providers. Manual mode needs the Antigravity IDE's agent to be invoked with the task prompt. Automatic mode runs the official `agy` CLI with personal Google authentication. The existing Antigravity IDE conversation is not automatically synchronized with that separate CLI conversation; the shared task/report files carry the context.

The worker cannot wake a finished Codex turn by editing a file. In automatic mode, an active Codex task can invoke `run`, await its process and continue verification. In manual mode, return to Codex with “Review task p001.” An always-running service/MCP adapter could add event delivery later, but is not required for this workflow.
