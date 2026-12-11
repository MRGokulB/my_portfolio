# Immersive edition: "Look beneath"

Branch `feat/claude-immersive-edition`, cut from `codex/portfolio-studio-edition` (`616cf41`). A local, experimental edition; publishing is a separate decision.

## The idea

Every product has a surface people use and machinery underneath. Gangaprasad builds both. His own projects say the same thing:

- JavaScript Universe: "Watch JavaScript execute beneath the syntax".
- DSA Universe: "Data structures mapped to physical memory".
- The hosted Home: "The interface is just the beginning".

So the site has one instrument, a glass inspection loupe. Wherever it rests on a real interface, it shows the drawing of what sits beneath that spot. The drawing is aligned to the screenshot's own pixel grid. Every label comes from `projectRecords.js` or the experience bullets in `portfolio.js`.

- **Beginning:** the finished Enclavia.ai page with the loupe resting on it. Name, role, Work and Résumé are all in the first frame.
- **Change:** the pointer, Tab key or a tap moves the loupe between four inspection marks: prerendered pages, the Brotli Nginx image, Cloud Run delivery and the LLM gateway.
- **Payoff:** "See everything beneath" opens the lens to the full system drawing. "Open the Enclavia case" morphs the specimen into the case file, where the same instrument continues.

### Concepts explored

| | Opening frame | Gesture | Into real work | Phone | Verdict |
|---|---|---|---|---|---|
| **A. Look beneath** | Name and practice beside the real Enclavia capture, loupe resting on it | Move the loupe; marks for keyboard and touch | Specimen morphs into the case plate (view transition) | Navigation first; 2D ring jumps to tapped marks; note below | **Chosen.** A real interface in the first second, one purposeful instrument, scales to every project |
| B. Paper trail | One solicitation sheet on a 3D desk | Scroll moves it through intake, cards, retrieval drawer, ticket rail, printer | The printed PDF lifts into the case | Five stills with captions | Opens on a reconstruction of a private system; long scroll; heavy modelling |
| C. Signal to structure | Glyph noise from a solicitation | Scroll organises glyphs into fields, then pages, then screens | Glyphs assemble into a card | Static typographic poster | Abstract, generic particle look, weak link to real interfaces, heavy GPU text |

The proposal pipeline from the brief still appears in A, as the capture-desk stepper on Home. That is where the one technical decision is explained: the web request does not wait, and a durable queue carries the work.

## Research → decision → phone

Awwwards checks were made on 11 Dec 2026. Nominee and award records are kept separate.

| Observation (source) | Decision | Phone adaptation |
|---|---|---|
| [NINEONELABS](https://www.awwwards.com/sites/nineonelabs), Nominee, 9 Dec 2026. A 20 s loader locks scrolling. Project modals have no URL, so Back leaves the site. | No loader; the DOM loupe works on first paint and WebGL upgrades it silently. Every case has a URL (`?project=&step=`), and Back closes it. | Same; scrolling is never blocked |
| [Wolf&Whale](https://www.awwwards.com/sites/wolf-whale-2), Nominee, 9 Dec 2026. The case repeats the index row's outcome sentence and chip word for word. | `records.result` appears identically on the folder print, ledger row, grid card, Home rows and the case lede. | The lede sits in the case's first screen |
| [MAG28](https://www.awwwards.com/sites/mag28), Nominee, 10 Dec 2026. The phone is a navigation-first product; the dialog moves focus in and out; a focused tile sat off-screen. | Native `<dialog>`, focus goes to the case title and returns to the opener; roving focus in the stepper and TV switches. | The case becomes a full-height sheet; folders become swipe rows |
| [Lusion v3](https://www.awwwards.com/sites/lusion-v3), Site of the Day, 2 Oct 2023. 3D inside an inset frame that scrolls away; simulated scrolling ignored Space and PageDown. | The specimen is a framed block in native scroll; no key is captured. | The frame stays inline |
| [Igloo Inc](https://www.awwwards.com/sites/igloo-inc), Site of the Day, 23 Jul 2024. The object stays centred, corner UI stays put, labels are pinned to the object; copy lives inside the canvas. | Loupe labels are real DOM text pinned to the mark; the canvas is `aria-hidden`; the note is a live region. | Labels move to the caption panel |
| Bulbs (local dossier 06): specimen data comes before the photographs | The case opens with a spec sheet: role, period, practice, status | Spec rows go two per line |
| 2xA (04): the method is shown by operating the artifact | The loupe and the stepper are things you operate, not pictures of them | Tap the marks or the step tabs |
| Danilo De Marco (01): the same letterforms at a new scale and in a new material | Surface vs beneath: the same page in two materials, paper and graphite | The 2D ring carries the same idea |
| Heat Bureau (09): a calm case opening, then the evidence | Case order: result, spec, evidence, description, steps, actions | Same order |
| Adam Jakubowski / KARGO (13, 11): a quiet index and a close-look exhibit | Folder, Ledger and Grid share one URL-backed filter bar | Ledger rows stack |
| V7 reviews and the branch comparison: dialog focus return, scrollbar clicks closing dialogs, live regions re-mounted by `key`, disabled buttons dropping focus | Bounding-box backdrop test, stable live regions, no disabled steppers (they wrap) | — |

### Skills used

| Source | Revision | Licence | Applied as |
|---|---|---|---|
| anthropics/skills `frontend-design` | 41bbe19 | Apache-2.0 | Avoiding default layouts and decorative tells |
| emilkowalski/skills | 8191efe | MIT | Durations, easing, interruptibility, reduced motion |
| vercel-labs/agent-skills | 5a37a63 | MIT (per skill metadata) | Interface guidelines, lazy chunks, view-transition approach |
| ui-ux-pro-max | 95b29e8 | MIT | Type scale and touch targets |
| Local: Impeccable, Taste, Hue, Hallmark gates, the design book | local | Apache-2.0 / MIT / private | Critique protocol, fold rules, WebGL budgets |

Rules taken from them:
- No eyebrow labels and no single accented word in headlines.
- Monospace only for real identifiers.
- Press 100 ms, hover 150 ms in and 120 ms out.
- The case morph lasts about 380 ms; the lens takes about 520 ms to open and 340 ms to close.
- No overshoot by reflex; WebGL pixel ratio at most 1.5.
- The 3D code is loaded lazily.

## Design system

- **Type.** Clash Grotesk 600 for display, Figtree for text, JetBrains Mono only for identifiers (steps, file numbers, the drawings). The longest project name, an architecture paragraph and the phone hero were typeset first. Four pairings were compared; Bricolage Grotesque and Clash Grotesk 500 both forced synthetic italics, and Instrument Serif lost hierarchy at small sizes.
- **Colour.** Each colour has one meaning:
  - Paper `#F3F1EC`, ink `#1E1B18`, muted `#5A544C` (6.6:1 on paper).
  - Graphite `#12171A` = the beneath layer.
  - Vermilion `#C8411B` = actions and the active path (4.97:1 with white text).
  - Layer colours mean the same thing in drawings, tags, folders and filters: Interface lavender `#B9A6F5` = Interactive web, Intelligence amber `#F2C14E` = AI systems, Infrastructure mint `#7FD1AE` = Full stack.
- **Motion.**
  - Each animated property has one owner. The loupe position is one pair of motion values that drives both the CSS variables (mask, magnification, ring, label) and the WebGL loupe.
  - The loupe follows on a spring (stiffness 260, damping 28).
  - Folders open once, as they enter the viewport.
  - No scroll reveals.
  - Reduced motion keeps colour and opacity changes, and the loupe jumps instead of travelling.
- **3D.**
  - **The object:** a machined aluminium barrel (lathe profile, knurled band), a dark inner wall, a clear-coat glass with a painted glint, and an offset ring shadow.
  - **Lighting:** a procedural studio environment built from Lightformers, with no network HDRs.
  - **Camera:** looks straight down (fov 16°), so the page stays flat while the barrel wall reads in perspective. The loupe is placed with parallax correction.
  - **Rendering:** `frameloop="demand"` draws only while the spring moves; dpr is capped at 1.5; the scene loads after first paint, desktop with a fine pointer only.
  - **Fallback:** the CSS ring if WebGL is missing or the context is lost.

## Evidence rules

- Inspection notes and steps quote or restate `projectRecords.js` and `portfolio.js`. The drawings are labelled "reconstructed from project records, not to scale".
- The supplied proposal-engine overview image showed figures nobody can back up (OCR confidence, latency). The project now uses the labelled registration-plate illustration, which is also the surface its case loupe inspects.
- No new metrics, certifications or generated media. Higgsfield was not used.
- JS and DSA Universe allow embedding, so their cases offer "Run it here" (a sandboxed iframe, on request). Enclavia, Mane Mess and Herbs Magic send frame-blocking headers, so they link out.

## Test results (11 Dec 2026, production build at `/my_portfolio/`)

**Static checks**
- `npm run lint` passes; `node --test src/components/loupe/loupeMath.test.js` passes 4/4.
- Build sizes:
  - main JS 466 KB (150 KB gzip)
  - CSS 98 KB (21 KB gzip)
  - lazy WebGL chunk 874 KB (237 KB gzip), loaded only on desktop with a fine pointer, after load and idle.

**Browser checks** (Python Playwright 1.62, Chromium):
- **Route matrix:** 8 routes (Home, Work in Folder, Ledger and Grid, two deep-linked cases, About, Contact) at 1440×900, 768×1024, 390×844 and 320×640. Across all 32 runs: no horizontal overflow, no console errors, no axe-core 4.10.3 violations (WCAG 2.0, 2.1 and 2.2 A/AA plus best practice).
- **Clipped controls:** a fonts-ready check on 24 route/viewport runs found none. An earlier run had caught the Grid view button running to 342 px at 320 px, fixed in this edition.
- **Interaction flows:** 35/35 checks passed:
  - hero identity and actions in the first frame;
  - the résumé PDF returns 200;
  - loupe by pointer, Tab, expand and Escape;
  - case open, focus to its title, Escape, focus returned;
  - stepper arrow, Home and End keys;
  - Universe "Run it here";
  - browser Back closes the case at the same scroll;
  - filter and view URLs; step deep links;
  - TV switches by click and arrow keys (one tab stop);
  - mailto and copy email;
  - focus after a route change.
- **Modes:** 11/11 checks passed:
  - reduced motion: no WebGL, the loupe jumps, folders open by default;
  - WebGL disabled: CSS ring fallback, no errors;
  - phone touch: a tap selects a mark, no target under 24 px, the case is a full-width sheet.

**Performance** (local preview, cache disabled):

| Conditions | LCP | CLS | Long tasks | Loupe frames |
|---|---|---|---|---|
| Desktop 1440, GPU (ANGLE D3D11), no throttling | 1.43 s (hero capture) | 0 | 3.4 s total (8 tasks; WebGL init included) | 17.0 ms avg / 16.8 ms p95 |
| Desktop 1440, SwiftShader software WebGL | 1.28 s | 0.004 | 1.8 s | 181 ms avg (software rendering) |
| Phone 390, 4× CPU, 9 Mbps / 150 ms | 3.6 s | 0.0007 | 3.4 s | no WebGL |
| Phone 390, 4× CPU, 1.6 Mbps / 300 ms | 5.0 s | 0 | 3.1 s | no WebGL |

Loupe frames were sampled while the loupe crossed the specimen, expanded and collapsed.

The largest remaining cost is the two font CDNs: blocking them in a test paints LCP at 0.63 s on desktop. They now load without blocking render. Self-hosting the font files is the next step.

**Motion** was recorded in both directions (loupe forward and reverse, lens open and close, case morph, folder close and open). The case morph was also checked frame by frame at 0.1× playback. The recordings sit in the git-ignored session folder (`motion-desktop.mp4`, `motion-morph.mp4`).

**Not verified:**
- physical iOS or Android devices;
- a screen reader;
- Firefox and Safari: the view-transition morph is skipped where the API is missing, and the case opens normally;
- real network conditions.
