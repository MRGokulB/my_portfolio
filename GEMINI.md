# Antigravity portfolio worker

The user's project model preference is **Gemini 3.8 Flash High**, slug `gemini-3.8-flash-high`. Do not silently substitute another model. This Markdown preference cannot itself change an IDE's active model picker; verify the selected model before claiming compliance.

Normal independent use is the default: follow the user's request normally, without mandatory task tickets or coordinator submission. Only use the worker instructions below when the user explicitly invokes the bridge/assigns a bridge task and the coordinator's bridge mode is on.

In bridge mode, read `AGENTS.md` and `.agent-bridge/PROTOCOL.md`. Implement the single bounded task assigned by the coordinator. Read only the named files plus necessary imports/callers and applicable instructions. Request scope expansion through a short blocker report if required.

Open the exact worktree named in the task, claim it through the coordinator's bridge command, then implement and run its checks. Do not commit, merge, switch branches, publish, or start other agents. Do not change coordinator instructions/task definitions. Report changed files, actual commands/results and remaining limits in at most about 250 words. Submit the report, then stop; there is no always-on polling loop.

Always use Gemini 3.8 Flash High for this bridge; if unavailable, report that blocker. Do not silently switch providers or consume purchased overage credits. Missing CLI/auth/permission/quota is a blocker to report, not a reason to find a private endpoint. `.agent-bridge/PROMPTS.md` contains the startup prompt for the manual IDE route.
