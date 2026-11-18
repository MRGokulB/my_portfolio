# V7 Open Archive — implementation and verification

Completed locally on 18 November 2026. Branch: `feat/portfolio-v7-open-archive`, worktree: `D:/FreeLance/Portfolio-Archive`. Production review: **http://127.0.0.1:3042/my_portfolio/**.

## What changed

The full active site is an original folio rather than the preceding sequence of introduction and cards. A layered cobalt cover moves an original monogram behind typography while an actual project enters the foreground. Native scrolling drives independent transforms; a direct skip and ordinary routes remain available. Home continues through a graphite JavaScript spread, unequal Mane Mess/private Proposal Capture pairing and an index/contact colophon.

The persistent Experience / Engineering lens recomposes actual project surfaces into product imagery and contribution notes. It works on Home, Index and all nine studies. The Index has real category filtering and mouse/keyboard preview selection. About combines portrait, letter, career and education. Contact is a correspondence layout with validated email-draft composition and clipboard recovery. Phone studies prioritize the selected project and offer a native disclosure for the full register.

One real subdivided Three.js image plane provides bounded corner curvature and pointer response. The scene activates near the artifact, runs on demand, settles idle, suspends offscreen and caps DPR at 1.5. Its image and HTML anatomy remain usable when flat view, reduced motion, unavailable WebGL or actual context loss removes the renderer. Phones opt in explicitly.

## Observed executable evidence

| Check                          | Result and limits                                                                                                                                                                                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                 | Exit 0 on final source.                                                                                                                                                                                                                               |
| Isolated Vite production build | Exit 0; tracked `dist/` preserved. CSS 45.25 kB / 8.25 kB gzip; main JS 429.02 kB / 136.95 kB gzip; separately loaded scene 867.44 kB / 234.69 kB gzip.                                                                                               |
| Production browser audit       | **77/77 PASS** in `runtime-evidence.json`, against port 3042 after the final source changes.                                                                                                                                                          |
| Responsive primary routes      | Home, Index, About and Contact at 320, 390, 768, 1024, 1280, 1440 and 1920px: one H1, decoded images and no document/body horizontal overflow.                                                                                                        |
| Project studies                | All nine at 390 and 1440px: complete problem/contribution/choices/stack sections, actual actions, decoded evidence and no horizontal overflow.                                                                                                        |
| Interactions                   | Layer transforms change with native scroll; skip reaches the project; lens visibly recomposes and persists across routes; filters count actual rows; keyboard selection changes preview; route focus returns to top; mobile project disclosure works. |
| Contact                        | Required/email validation; CDP observes an encoded mailto draft preserving special characters/newlines; clipboard denial exposes manual recovery. No message is sent or stored by this site.                                                          |
| Real WebGL                     | Actual canvas, changing curvature with scroll, bounded pointer response, idle rendering, successful flat-to-depth round trip and actual `WEBGL_lose_context` fallback. Reduced-motion, unavailable-WebGL and phone opt-in paths pass.                 |
| Accessibility automation       | **14 axe scans, 0 violations**: seven primary/representative project routes at 390 and 1440px. This is not a full conformance certification.                                                                                                          |
| Recovery                       | Missing-project path, actual PDF response and no-JavaScript email/resume access pass. No uncaught browser errors observed.                                                                                                                            |
| Rendered review                | Independent reviewer inspected 15 images and live keyboard/focus flows. Coordinator recaptured primary routes/representative studies from production and inspected final Engineering lens frames on desktop/phone.                                    |

Reproduce with the commands in [README](../../../README.md). The browser harness records the locally available Playwright/axe and Chrome paths; they may need adaptation on another machine. Captures/build output are intentionally ignored. Browser evidence and reproducer scripts are committed.

## Audit findings resolved

- Intrinsic image aspect ratio forced phone Index/study grids wider than their columns. Explicit minimum sizes and `minmax(0, 1fr)` fixed the source of overflow.
- Suspended texture loading escaped the R3F Canvas and caused context recreation/loss. Suspense now wraps the artifact inside Canvas. Actual depth rendering, flat-view round trip and context-loss recovery pass.
- A focus guard centered the entire main element on route change. It now excludes main while keeping individual form controls clear of the fixed chrome.
- A leftover scaffold H1 rule overrode page-specific typography and caused a 322px document at 320px. Removing it restored intended title sizing; final production reads 320px.
- Centered screenshot cropping cut opening words. CSS and WebGL now share top-left registration; fresh artifact/lens captures were inspected.
- Nine register links crowded the mobile study opening. A keyboard-operable native disclosure now brings the selected heading into the first screen.
- Reusable dock colors, sentence-case labels and shorter links replaced stray literals and tracked capitals.

The [independent review](../../../docs/V7-VISUAL-REVIEW.md) preserves the state at its own snapshot. The coordinator's subsequent final production run resolves its remaining 320px and route-position checks; it does not rewrite them as independently tested.

## Skills and heuristic limits

Primary guidance: Gravitas reliability and Shrut UI/UX immersive. Hallmark custom direction/craft/review and previously reviewed Pro Max guidance supplement this user-requested original composition. The user supplied the audience, material, color preference and explicit free hand; no further permission questionnaire was necessary.

Hallmark's rendered scanner ran, produced five captures and was rerun after addressing meaningful findings. Its final result is **3 FAIL, 21 REFLEX, 10 WARN**, not a clean Hallmark certification. The three remaining failures prescribe a 1360–1520px hero container, a single-screen hero and fewer introductory text blocks. Those prescriptions conflict with the expressly requested full-bleed layered scroll narrative. The scene is intentionally taller than one viewport; direct skip/navigation and static alternatives provide the short route. Its source analyzer also undercounts JSX/Motion sections and misidentifies the below-fold portrait as the LCP image. Actual cover artwork is eager/high priority.

Other reviewed flags: optical 3/6/7/10/14/18px spacing is retained where it serves compact labels/controls; one long tablet study link may naturally wrap; 97px between compositions is deliberate; fixed dock uses both an edge and soft elevation to remain legible across light/dark fields. The card-contrast warning reads the inherited color without its explicit white child overrides; actual Contact axe scans pass. Headings use authored line breaks, and distinct compositions use different gaps. These are recorded design judgments, not suppressed test failures or claims that every skill rule passed. The adaptive user brief governs conflicting marketing presets.

## Reference research and original assets

The [reference audit](../../../docs/V7-REFERENCE-AUDIT.md) records exact historical and 2026 Awwwards entries, actual settled desktop/phone navigation and project journeys, adopted principles and access limits. No reference assets, paid template or React Bits source were copied. Colombel received HTTP/DOM review only because its screenshot timed out. A current live page is never presented as a recording of its historical award edition. No award or nomination is promised.

The original transparent GB brand sculpture was generated through Codex image generation, then encoded as a 160,334-byte WebP for delivery. The source PNG is retained. It is decorative identity artwork, not a screenshot of software. Public project captures, portrait, resume and labelled private overview retain their original provenance. Private applications receive written notes rather than fabricated product imagery or outcomes.

## Gemini worker provenance

Task `portfolio-v7-pages` used the authenticated Antigravity CLI with exact model **`gemini-3.8-flash-high`**, overages disabled for that session and a five-file allowlist. Workspace `Portfolio-Archive-Gemini`, branch `worker/portfolio-v7-pages`, baseline `0aa9537`. The worker actually implemented Work, About, Contact, Study and their stylesheet. Original draft patch SHA-256: `438306c2d2e4ab773a5367cf2216cd1f485a99640eb5eef098d4d6746fa10ae8`, retained in the ignored coordinator mailbox.

Codex integrated the draft, revised copy/layout/accessibility and the mobile register, authored shared/home/3D code and independently tested the complete result. Final five worker files were round-tripped and reverified by the bridge with ESLint and an isolated build. Task status is **accepted**; the reviewed worker snapshot is commit `2b16213`. Acceptance is based on that review and the integrated 77-check browser result, not the worker's unverified visual claims. Native review supplied the separate rendered audit. No alternate Gemini model or global permission/authentication change was used.

## Remaining practical limits

Chrome desktop automation does not establish physical-phone GPU performance, iOS/Safari behavior, screen-reader output, virtual-keyboard layout or Core Web Vitals. The build warns about the lazy scene exceeding 500 kB raw and outdated browser-compatibility databases; those are reported rather than concealed. Dependencies were not churned to silence warnings. Fonts need network access and have local fallbacks. Email sending depends on the visitor's configured mail app. Older resume/data inconsistencies are preserved without new numerical claims. No deployment, remote push or business-site change was performed.

**Executable site verdict: PASS. Hallmark heuristic result: partial, with explicit brief-driven exceptions.**
