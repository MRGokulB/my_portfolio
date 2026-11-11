# V5 audit | 11 November 2026

**VERDICT: PASS**

Branch: feat/portfolio-v5-full-picture. Baseline: a64df61 on feat/portfolio-v4-project-explorer. V4 and prior snapshots remain available. No dependency change, remote push, deployment, or tracked dist replacement.

## What changed and why

The brief asked for a different, refined portfolio built around the whole hiring journey. V4 led with conceptual diagrams; V5 leads with actual public products and a clear full-stack/AI role. The custom direction was defined in root DESIGN.md before implementation after comparing a product exhibition, a fieldbook and a spatial observatory.

The new system uses a genuine rounded-solid Three.js triptych, restrained Framer Motion, readable studies for all nine projects, coherent Work/About/Contact routes, a career record and direct résumé/contact access. The user rejected the initial rose/burgundy palette and explicitly selected **light porcelain, graphite and cobalt blue**. That final palette applies across every route, the 3D silver frames, form states, focus indicators, browser theme color and favicon.

Material is six public-site captures, a supplied private system overview, two private written-note covers, the supplied portrait and existing résumé. No fabricated impact numbers, certifications, endorsements or availability claims were added. Generic GitHub-profile destinations are not labeled as project source.

## Executable evidence

| Validator | Observed result |
| --- | --- |
| npm run lint | PASS after the final application source changes |
| Vite isolated production build | PASS, 2,110 transformed modules |
| Production Chromium runtime-audit.mjs | 74/74 checks PASS after the final palette and UI changes |
| axe-core 4.10.3 | 14 scans, zero detected violations |
| Computed final palette contrast | Ten pairs PASS; main ink 16.03:1, cobalt button text 4.76:1, dark-band focus 9.04:1 |
| Hallmark rendered sweep | 0 Floor FAIL, 0 open REFLEX; 20 source files, 5 routes, 25 captures |
| Fresh hero review | Two findings fixed and recaptured |
| Fresh full-site review | Four findings fixed; required scoring round returned ship, all four resolved |
| verify.mjs | PASS: evidence, build artifacts, branch and preserved tracked dist |
| git diff --check | PASS |

Runtime coverage includes the four original routes at 1920, 1440, 1280, 1024, 768, 390 and 320px; all nine studies at desktop and phone widths; actual image loading; no horizontal overflow; project-filter and list/grid behavior; résumé PDF; invalid-study recovery; keyboard skip/main focus; gallery selection by Enter/Space; actual changed Canvas pixels; static view and reset; real CDP touch scrolling across Canvas; context loss; unavailable WebGL at startup; reduced motion; contact validation, encoded mailto draft, clipboard failure; and no uncaught browser errors.

The fourteen accessibility scans cover four original routes plus public, private and source-backed studies, each at 1440 and 390px. This is automated detection, not a complete manual conformance certification.

The gallery settles to **zero observed requestAnimationFrame callbacks over a 700ms idle window** after interaction. Rendering is on demand; DPR is capped at 1.5. The WebGL chunk is separate and does not load in the tested reduced-motion and unavailable-WebGL cases.

Production artifacts: main JS 423.58kB / 135.82kB gzip; deferred Three.js/R3F gallery 870.18kB / 235.67kB gzip; CSS 49.40kB / 9.12kB gzip. Exact byte counts and SHA256 hashes are in verification.json. Vite warns about the gallery chunk size; the lazy boundary, limited scene, demand loop and static alternative are intentional. No artificial chunk-limit increase was used to conceal the warning.

## Findings resolved

| Finding | Resolution |
| --- | --- |
| Gallery disappeared even with working WebGL | Removed an effectful Canvas fallback. R3F mounts fallback DOM children even when the browser supports Canvas, so the effect incorrectly signaled failure. |
| Unsupported WebGL emitted uncaught library errors | Added a WebGL2 capability probe before lazy import; release the probe immediately. The installed renderer's asynchronous initialization can reject beyond the React boundary. No node_modules patch or waived browser error. |
| Loading handoff briefly doubled/washed out the selected capture | Switch static/Canvas visibility atomically; removed the mismatched-size crossfade. |
| 320px headline lost its intended two-phrase form | Narrow-screen display size now keeps each phrase on one line. |
| 768px primary action wrapped | Stack the introductory layout through tablet widths and keep the primary label intact. |
| Dark footer focus ring lacked contrast | Use a dedicated light-blue focus role on dark graphite bands. |
| Form field edges lacked 3:1 contrast | Use the stronger muted-ink role for field boundaries. |
| Mobile project selector wrapped its full name | Visible JS Universe label on small screens; full JavaScript Universe accessible name retained. |
| Project hover moved both image and arrow | Captures remain still; one small arrow response provides feedback. |
| Initial palette did not meet the user’s preference | Replace it with the explicit user selection: porcelain/graphite/cobalt, neutral silver frames, blue actions with light text, and no residual pink brand surfaces. |
| Generic closing phrase | Restored the direct existing product/team invitation within the new layout. |
| Expanded career links could wrap | Shortened the visible website label and keep it on one line. |
| Raw spacing and off-scale values | Converted active route styles to reusable spacing roles and consistent increments. |

The independent final review confirmed the product imagery, hierarchy and recruiter clarity remain intact after the refinement. Its required single scoring round resolved all four findings; it was not repeatedly rerun for a preferred answer.

The later user-selected palette was checked as a separate narrow change: ten computed role-pair contrast checks, a fresh rendered sweep, renewed route/interaction/accessibility tests and a bounded visual palette check. Original product images retain their actual colors; the portfolio does not recolor the evidence to fit its branding.

## Hallmark decisions and warning review

Six documented Reflex exceptions produce seventeen instances: supporting-route heading wrappers are not whole heroes (44c/79); long-document passages use compact reading seams and annotation subheads (59/78); the hiring invitation is intentionally concise (77); native multi-part project selectors are generously sized (39b). These are recorded in the CSS stamp, DESIGN.md and Hallmark log. No contrast, overflow, truthful-content or keyboard failure was waived.

Seventeen WARN were reviewed: short leads/captions and recovery text use appropriate compact measures; below-fold images remain lazy; the filled-button detector counts the inset icon compartment and quiet view toggle as extra recipes; the display/body system uses several purposeful weights. F15 records the varied internal whitespace of asymmetric editorial pairs while shared container edges and the primary action remain consistent. Word-budget notes include long-form career/project material, retained for recruiting assessment rather than cut to a marketing-screen heuristic.

## Source and skill use

Gravitas grounded the scope, contract and executable evidence. Shrut UIUX chose an immersive focal point with quiet supporting pages. Hallmark provided the custom direction, scaffold, source/render sweep and fresh-context reviews. Reviewed Impeccable, Taste Skill, Hue and AI Design Skills references supplied selected hierarchy, token and motion techniques within one system. Official R3F and Motion documentation governed demand rendering, ref-based animation, bounded movement and reduced motion.

The sources and cross-checked community 3D/Motion skills are recorded in sources.json. External design CLIs were not installed or claimed to pass. No paid ThreeUI source, model download, video provider or generated product screenshot was used. The adaptive local UI/UX skill already at version2.0.0 was preserved.

## Limits and useful next material

Testing used installed Chrome with headless rendering and permitted SwiftShader. Physical-device GPU/thermal behavior and Safari/Firefox were not verified. No absolute performance score or hiring outcome is claimed. Real email sending is intentionally outside the local mailto composer; only the requested draft was inspected. External links are correctly wired but that does not establish every external service's uptime.

The supplied résumé and original data still disagree on some dates, grades and experience wording. They were preserved; no fresh numeric marketing claims were inferred. An updated, consistent résumé would most improve the remaining hiring material. All visual slots are already filled by existing project evidence and the supplied portrait.

The tracked dist remains the earlier deployment snapshot. The new production build is deliberately isolated in the ignored session build directory. Local development uses the source on the new branch.
