# Full stack. Full picture.

Version 5 is a custom portfolio exhibition for Gangaprasad Boddawar. The audience is recruiters and engineering leads assessing full-stack, AI product and cloud delivery. The task is to understand fit, inspect real work, then reach the résumé or contact. The design supports assessment; it cannot promise hiring.

## Direction chosen before implementation

Three candidates were compared: a product exhibition, an engineering fieldbook, and a spatial observatory. The exhibition wins because actual products lead, with one memorable 3D interaction and no exploration prerequisite. The fieldbook risks a familiar editorial template; the observatory makes recruiters navigate a world before finding evidence.

The idea is **proof, in perspective**. A gallery of real products becomes a physical triptych in the hero. Selecting a project brings its rounded solid frame to the front. Screenshots remain real evidence, not abstract layers or decorative orbs. Clear contribution stories continue below the gallery, and every route belongs to the same system.

## Look

The user explicitly selected **light porcelain, graphite, and cobalt blue** after rejecting the rose/burgundy palette. The final system uses low-chroma porcelain surfaces (L98 for reading, L96.5 for the hero), graphite ink (L23), a single cobalt action role (L56 C0.22 H265) with light text, and neutral silver-gray 3D frames. Focus on dark bands uses a lighter blue role; form boundaries use the stronger muted-ink role. This color direction is by request. Reddit Sans display provides broad, decisive letterforms; Figtree body is retained for readability and continuity. All UI colors and type go through role tokens. Corners are 24px for major exhibit surfaces, 12px for controls, 8px for fields. One primary filled button treatment has a separate icon compartment. Cobalt is concentrated in useful actions rather than spread across the page.

## Architecture

- Home: large identity and clear proposition; true-3D project gallery; three generous public project studies; private Proposal Capture engineering note; concise career record; portrait and working context; direct hiring/contact invitation.
- Work: all nine real projects, existing filters and grid/list controls; each opens a readable study with problem, contribution, engineering choices, evidence and real links.
- About: portrait and personal approach, grounded capabilities, career and education. No percentage skill meters or unverified certifications.
- Contact: direct email, social links, working context and the existing transparent email-draft composer, with all validation and clipboard recovery preserved.
- Project studies: ordinary routes nested beneath Work; data grounded in portfolio.js and the existing project assets. Private imagery is explicitly described as a system overview. Generic GitHub profile links are never presented as project repositories.

## Composition and motion

The hero is a wide typographic upper register and a panoramic product exhibit beneath it. Headline and work/resume actions fit at 1280x800. Below, generous asymmetrical screenshot studies alternate with readable engineering detail; there is no repeated grid of capability cards. Body text never parallax-scrolls. Navigation is plain with an active underline.

One canvas, lazy-loaded. Actual rounded extruded frames, unlit screenshot textures, a matte gallery floor and directional light. On-demand rendering; DPR capped at 1.5, no postprocessing, external models or HDRs. Native buttons select projects; compact mobile labels retain full accessible names. Small mouse tilt and a restrained scroll-linked exhibit angle provide depth. No autoplay. Static view and reduced-motion mode show the product capture immediately. A WebGL2 capability probe precedes the lazy import and is immediately released. Context loss and loading failure retain the same capture and actions. Native touch scrolling is preserved. Static and Canvas views switch atomically to avoid overlapping copies. Project screenshots remain still on hover; the link arrow supplies feedback.

Motion hierarchy: a small hero entrance, selected-project transitions, ordinary control feedback, and the single structural 3D scroll response. All other content remains visible at rest. There is no scroll lock, custom cursor or loading gate.

## Material and limits

Real: supplied identity, portrait, resume, career data, nine project descriptions, six public project captures and real links. One private project has a supplied system overview; two have written notes. Lead public work: Enclavia, JavaScript Universe, Mane Mess. Private technical detail: Proposal Capture. Absent: verified outcome measurements, client quotes, a verified certifications list, resolved resume/data discrepancies. No new numeric experience claims, grade claims or guaranteed availability.

Existing data and disputed resume facts are preserved. No new dependency is required. V4 remains on its branch. Tracked dist is preserved; QA builds go to the ignored session directory.

## Files and skill composition

Edit shared tokens/styles, Layout, Hero, HomePage, selected-project and career/person sections; create a dedicated WebGL gallery and host, recruiter-facing project study data/routes, and route styles. Work/About/Contact keep their routes and functional wiring. No source file or route is deleted.

Primary: Gravitas + adaptive Shrut UIUX immersive mode with quiet professional supporting pages. Hallmark custom direction and rendered gates. Prior reviewed Impeccable/Taste guidance informs artifact-first hierarchy and motion restraint; Hue informs the portable token system; AI Design Skills informs audience/offer/proof ordering. Conflicting generic structures and compulsory effects are not combined. Exact source provenance is retained under the V3 references; current official 3D/Motion guidance is recorded in the V5 audit.

## Document and audit exceptions

The site includes a Home exhibition, a project directory, a personal profile, a working contact form, and long project documents. Page headings on the supporting routes are not first-screen heroes: actual portraits, captures and forms follow immediately. Render heuristics that treat their heading wrappers as entire heroes report false dead bands (44c/79). Project-document passages deliberately use compact spacing and annotation-sized subheads (59/78), and the final hiring invitation remains brief (77). Gallery selectors exceed generic marketing button height to accommodate their project identity and generous touch targets (39b). The shared container and action recipe remain consistent; asymmetric image/text pairings use intentionally wider internal whitespace (F15). These are documented design decisions, not exemptions from contrast, keyboard, truthful-content or overflow checks.
