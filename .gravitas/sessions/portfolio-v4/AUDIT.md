# Project Stories audit

10 November 2026. Branch: feat/portfolio-v4-project-explorer. Baseline 9b18217 is preserved on snapshot/portfolio-v3-stack-2026-11-10.

**VERDICT: PASS.** Lint and production build passed. The final runs passed 52 core checks, 75 project/step checks, all 12 axe scans, and three post-scroll touch cases. Hallmark recorded 0 FAIL and no open REFLEX findings; 8 WARN, 13 instances of documented exceptions and 7 NOTE findings were reviewed.

## Resulting experience

The generic stack has been replaced by three different, manually explorable models tied to the supplied portfolio data:

| Project | Visible model | What changes as the visitor explores |
| --- | --- | --- |
| Enclavia.ai | A system map with an interface, services, vector storage and deployment foundation | Selected component elevation, relationship emphasis and a specific capability explanation |
| Proposal Capture | A document workflow with interpretation, retrieval, orchestration and compilation | The selected stage, traced connections and the explanation of that part of the workflow |
| JavaScript Universe | Example source beside a call stack and lexical scope | The current source line, execution frame, retained binding, returned value and explanation |

Each project also changes the substantial real website screenshot and its destination. Project and component controls are native buttons. Flat view retains every explanation; ordinary Work, About, Contact and résumé access remain independent of the scene.

The scenes use CSS perspective, matching rounded depth contours, Framer Motion and SVG relationships. They have no autonomous animation loop or WebGL requirement. Existing Three.js dependencies remain unused in the active production graph. No new dependency, paid asset service or remote model was introduced.

## Evidence

| Check | Evidence |
| --- | --- |
| Lint | npm run lint, exit 0 |
| Production build | Exit 0; isolated output in this session's build directory; tracked dist preserved |
| Output size | JavaScript 427.16 kB / 138.55 kB gzip; CSS 47.44 kB / 9.63 kB gzip |
| Route and interaction regression | 52 PASS, 12 clean axe scans; [audit.mjs](audit.mjs), wrapped by [production-smoke.mjs](production-smoke.mjs); [evidence.json](evidence.json) |
| Scene checks | 75 PASS; [explorer-audit.mjs](explorer-audit.mjs); [explorer-evidence.json](explorer-evidence.json) |
| Post-scroll touch activation | [touch-probe.mjs](touch-probe.mjs), cases [Enclavia](touch-case-0.json), [Proposal](touch-case-1.json), [JavaScript](touch-case-2.json) |
| Design sweep | Hallmark render check across 19 source files and four production routes; 20 captures |
| Independent finishing review | Two findings resolved and confirmed against fresh phone captures |

The core checks cover route focus, keyboard skip/project/node activation, bounded drag and reset, the closure example's changing frames and retained value, all work filters and views, résumé access, field validation, draft composition, clipboard success/failure, reduced motion, touch scrolling and the no-script fallback. Four routes are checked at 1920, 1440, 1280, 1024, 768, 390 and 320px. axe-core 4.10.3 scans all four routes plus the two additional project scenes at desktop and phone sizes.

The scene checks cover all three projects and all four steps at 1440, 1024, 768, 390 and 320px. They check distinct layouts, one selected node, selected-title exposure, text containment, absence of page overflow, flat/spatial state, and whether another node covers a label. CSS 3D can make browser hit testing return the board instead of its painted face, so a background hit alone is not treated as proof that text is hidden; actual input and screenshots are checked separately.

## Findings fixed

1. **Generic project metaphor:** project selection now changes the model itself, rather than swapping labels on identical slabs.
2. **Protruding rounded corners:** matching rounded contour layers form the thickness of each node; rectangular side-panel corners are gone.
3. **Selected text contrast:** a measured 4.31:1 note was corrected using the stronger secondary-ink token.
4. **Mobile pipeline overlap:** a more-specific desktop stagger selector defeated the first margin reset. The reset now matches that specificity; all four cards and their Explore text remain separated.
5. **Narrow controls orphan:** the 320px controls use two balanced rows instead of leaving Reset alone.
6. **Overlong runtime layout:** code spans the phone width with stack and scope below it in two columns. Actual code uses native monospace at a readable size.
7. **Touch activation after scrolling:** observed CSS 3D hit testing could retarget a visible-node tap to the board. A bounded fallback resolves that tap against the visible node and activates its native button. Normal keyboard/click handling stays on those buttons, and drag movement suppresses fallback activation. Real touch-scroll/tap cases exercise all three layouts.
8. **View toggle semantics:** Flat view keeps a stable accessible name and reports state through aria-pressed. Reset restores the initial step and spatial view.

The independent review identified pipeline overlap as Gate 73 and the narrow controls as F20. Both were fixed, recaptured at 320 and 390px, and confirmed resolved in the required scoring round. The reviewer found the three models distinct, grounded in the supplied data, and legible on phones.

## Design sweep interpretation

The real contrast failure was fixed. Documented exceptions cover larger project/component selectors, functional labeled diagrams paired with real screenshots, and inherited route-header/footer-spacing heuristics. No Floor finding is waived.

The remaining non-blocking findings are reviewed: shared below-fold images retain lazy loading; the route animation wrapper confuses the section-count heuristic; the selected Work filter is a state control rather than a competing CTA; straight quotes belong to the JavaScript string example; career and comparison copy is retained. Exact final sweep output is stored locally in hallmark-all-routes.log, which is ignored with the other tool logs.

## Content and limits

Capabilities and technology names come from the supplied portfolio data. These are explanatory sketches, not verified deployment topology, live telemetry or customer document processing. The JavaScript snippet is explicitly a simplified teaching example. No business metrics, endorsements or user counts were added.

The v3 [source provenance](../portfolio-v3/references/sources.json) and licenses remain the record of the named design guidance. [DESIGN.md](DESIGN.md) records this version's concept and source boundaries. The adaptive local UI/UX skill remains at version 2.0.0 from the previous round.

Tests use Chromium and mobile emulation. Physical Safari/iOS, Firefox, low-end hardware, real assistive-technology use, and Core Web Vitals were not measured. Fonts still use Fontshare/Google Fonts with local fallbacks. The existing résumé/data inconsistencies remain documented in the v3 audit; the redesign does not rewrite personal records.

No push, remote publishing or messages to others were performed. The previous production snapshot and project data are preserved.
