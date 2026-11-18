# Open Archive refinement audit

18 November 2026. Branch `feat/portfolio-v7-refined-motion`, based on original V7 `f40f17c`. Preview: **http://127.0.0.1:3044/my_portfolio/**. The older build remains at port3042. No public deployment, remote push, business-site change or global skill/model-setting change was performed.

## Final direction

The user's preferred **porcelain, graphite and cobalt** palette and original cobalt artwork are restored. The hero uses a light porcelain background in response to the earlier objection to a heavy full-blue field. Cobalt remains in the sculpture, selected accents, private record and Contact surface. The mineral experiment is inactive; its generated illustration is retained only under ignored exploration captures. This session's historical folder name does not describe the active palette.

Read and applied the user's Antigravity skill at `C:/Users/Lenovo/.gemini/config/skills/shrut-uiux/SKILL.md`, version2.0.0, plus Gravitas and existing Pro Max guidance. The skill's relevant principles are adaptive mode, semantic color roles, contrast, real material, bounded purposeful motion, touch operation and responsive browser verification. No further reference-site research was required for this refinement; the original primary-source research remains in `docs/V7-REFERENCE-AUDIT.md`.

## Refinements and reasons

- **Navigation:** moved the bottom floating dock into the sticky header because it repeatedly obscured project imagery and captions. A ResizeObserver supplies actual header height for scroll/sticky positioning, including the phone lens row.
- **Cover:** shifted the desktop sculpture away from the dark headline after actual captures exposed low local contrast. The phone heading sits above the artwork, and the skip link has a paper backing. Duplicate decorative outline type is hidden on phones.
- **Scroll narrative:** reduced the cover from260svh to240svh, reduced the plate's entrance angle from12 to7degrees and the sculpture rotation/scale range, added bounded spring smoothing and staggered the contribution note after the artifact. Native scrolling and direct skip remain intact.
- **Page/lens transitions:** replaced the full-screen curtain with a320ms content entrance and450ms slim progress line; lens transition is500ms with a shorter note entrance. Reduced motion removes the presentation effects.
- **Index:** on phones/tablets List shows direct study links, while Preview exposes a labelled native project select and the selected artifact. Filtering keeps selection valid. Desktop retains both panes and now has enough containing-block height for its preview to stick.
- **Reliability:** self-hosted the unmodified font files, bundled their licenses, deduplicated identical DM Sans payloads and preloaded the primary faces. The three WOFF2 files total81,684bytes. No Google Fonts response is required during navigation.
- **Small-screen polish:** skip uses measured header height instead of a hardcoded140px offset; Contact email breaks intentionally before the domain instead of leaving a final single character.

## Executed verification

| Evidence                      | Observed result                                                                                                                                                                                                                                                                         |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Final ESLint                  | `npm run lint`, exit0.                                                                                                                                                                                                                                                                  |
| Isolated production build     | Exit0; tracked `dist/` preserved. CSS48.01kB/8.58kB gzip, mainJS431.89kB/137.85kB gzip, optional scene867.44kB/234.69kB gzip.                                                                                                                                                           |
| Full-site browser harness     | **77/77 PASS** in `runtime-evidence.json`, using final port3044 build.                                                                                                                                                                                                                  |
| Additional refinement harness | **19/19 PASS** in `refinement-evidence.json`.                                                                                                                                                                                                                                           |
| Accessibility automation      | **14 axe scans,0violations**, covering seven primary/representative study routes at390/1440px. Independent reviewer separately ran three scans with0violations.                                                                                                                         |
| Full responsive coverage      | All four primary routes at320/390/768/1024/1280/1440/1920px; all nine studies at390/1440px. One H1, decoded images, no document/body horizontal overflow.                                                                                                                               |
| Header geometry               | Additional320/390/768/1100/1101/1150/1280/1440/1920px checks: no brand/nav/lens/resume overlap and CSS header height matches actual height.                                                                                                                                             |
| Palette                       | Nine rendered text/focus role pairs meet their4.5:1text or3:1focus thresholds. This does not substitute for reviewing text over imagery; that separate headline/art issue was corrected visually.                                                                                       |
| Native interaction            | Touch List/Preview/select/filter/direct-study flow; desktop sticky preview; keyboard preview/route focus; measured phone skip; email validation/encoded draft/clipboard failure all pass.                                                                                               |
| Motion/3D                     | Scroll layers change, route entrance settles to fully opaque/untransformed content with no full-screen overlay; reduced motion bypasses effects. Actual WebGL fold/pointer, idle rendering, flat round-trip, actual context loss, unavailable renderer and phone depth opt-in all pass. |
| Network reliability           | Refinement journeys pass with all external requests blocked; local font faces load and tested navigation makes no third-party request.                                                                                                                                                  |

Primary pages and representative studies were recaptured at1440/390px. The coordinator inspected the final light cover, cleared desktop headline, phone skip link and email composition. Independent observations and limits are in `docs/V7-REFINEMENT-REVIEW.md`. Reproducer scripts and JSON results are committed; image captures/build files remain local and ignored.

## Worker provenance

Gemini **3.8 Flash High**, exact slug `gemini-3.8-flash-high`, authored the bounded two-file Index refinement in `Portfolio-Mineral-Gemini`, baseline `f40f17c`, through task `portfolio-mineral-index`. The first attempt produced a draft/report but ended with a provider DNS error. After DNS resolution was independently confirmed, the second allowed attempt completed. No alternate model was used.

Codex reviewed the actual diff, removed worker-defined global accent defaults so the shared palette remains authoritative, strengthened the select boundary, integrated the files and ran the complete browser verification. Final worker files were round-tripped and independently verified with ESLint/build by the bridge. The task is **accepted**, and the worker snapshot is commit `82cd224`. The worker's statement that CSS rules establish viewport behavior is not treated as browser evidence; actual interaction/viewport checks above supply that proof.

## Limits

These are installed-Chromium/headless checks, not physical iOS/Android, screen-reader, virtual-keyboard, GPU battery, Core Web Vitals or cross-browser certification. Email draft composition is tested; actual sending belongs to the visitor's email client. The existing build warnings about the lazy scene's raw size and old browser-compatibility databases remain. No clean Hallmark scanner or award result is claimed for this refinement. The design system is a scoped refinement of the established folio rather than a new theme or framework migration.

Font sources/licenses: [Barlow Condensed](https://github.com/google/fonts/tree/main/ofl/barlowcondensed), [DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans); the corresponding OFL files are included in `public/assets/fonts/`. Fonts and Google CSS source were retrieved from the official provider; the saved acquisition script records the exact request.

**VERDICT: PASS**
