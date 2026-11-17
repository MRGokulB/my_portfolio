# Bounded visual implementation: the complete UI

Implement the full coherent visual redesign using existing React/Motion packages. This is not a hero-only task. Read the V6 direction, the named source/data and imports. No new npm package is required. Keep existing routes, portfolio data, resume URLs and contact behavior.

Primary concept: **The whole path**. Porcelain/graphite/cobalt; bold architectural typography, full-width compositions and readable body text. Whole-site quality matters. No tiny captions, generic three-card feature grid, fake terminal/counters, certifications or skill meters. Real captures are in public/assets; portrait at public/profile.jpg. Use native-scroll-linked effects sparingly and meaningful selected states. Every homepage composition should feel different.

The coordinator supplies `src/components/signal/PathSculpture.jsx` (default component props activeStage number, onStageChange function). Do not edit it; its current SVG is a valid placeholder for a real WebGL implementation. It includes its own accessible process buttons. Import it directly; the component manages lazy-loading. The 3D scene is one part of the experience, not the page's entire idea.

Use `signalIdentity`, `traceStages`, `signalProjects`, `signalCareer` from `src/data/signalPortfolio.js`. traceStages have id,label,title,text,tool,artifact. signalProjects have title,href,slug,image,imageAlt,intro,role,contribution,decisions,liveUrl,sourceUrl,category,technologies,captureNote. Their order is JS Universe, Enclavia, Proposal Capture, Mane Mess. Public captures are real interfaces; Proposal is an explicitly labelled supplied system overview. Never invent results or client proof.

## Your files

- Replace `src/pages/HomePage.jsx` using new `src/components/signal/SignalHome.jsx`.
- Rewrite `src/components/Layout.jsx` navigation/footer with strong restrained identity. Keep primary route links, skip link, focus-on-route-change, dynamic titles, current nav states and resume access. Add a native mobile disclosure menu if needed. No cursor replacement.
- Create `src/styles/signal.css`, loaded once at the END of App.jsx after globals. It may override inherited tokens and styles; avoid a second full reset.
- Refine all supporting routes visually through signal.css: WorksDirectory and ProjectCard, About/Skills/Experience/Education, Contact, ProjectPage. You may edit `src/pages/ProjectPage.jsx` for improved editorial structure while retaining all case-study data/links. Do not edit the other existing section JSX unless the coordinator grants scope.

## Home compositions

1. Identity + process sculpture. Confident large h1 “I build the whole path.” Name/role immediately visible. One clear selected-work action and resume access. Have activeStage state, PathSculpture activeStage/onStageChange and a DOM explanation using traceStages[activeStage], with a real Proposal Capture study link. Whole composition should feel like a designed cover, not a generic left-copy/right-card template. Label illustration honestly. At 1440px keep introduction, sculptural mass and primary action recognizable in first screen.
2. Editorial project index: four large native selector rows; selection/focus changes an actual large project capture, role/summary and study link. DOM links still provide clear project access. No autoplay. This is the showcase interaction inspired by Flowing Menu, implemented originally. Display real screenshot details at meaningful size, not tiny low-contrast tiles.
3. Asymmetric Enclavia spread with capture and narrow delivery story: interface → prerendering → container → Cloud Run. Personal contribution, not whole-company ownership. Link study.
4. Graphite panoramic JS Universe spread with actual screenshot and brief context/memory/closure anchors linking to the project study or actual live URL. No fake live V8 demonstration or FPS claim.
5. Quiet engineering decision: durable jobs and deterministic document output, with an accessible simple diagram showing stages and a specific explanation. Different composition from the hero/index.
6. Human context: actual portrait, short specific biography, selected factual career entries and About/resume links. Do not publish unsupported duration or grade claims.
7. Contact close can be part of the shared footer: a striking clear email action, socials/resume, no fake availability promises. The dedicated Contact route retains the existing validated email-draft workflow.

## Craft and behavior

- Desktop editorial grid, max-width around 1440px, generous varied whitespace; 16px+ body, 44px+ controls, contrast AA. At 390px recompose to single-column rather than shrink; preserve useful imagery, headings and actions. Check 320px too.
- Use installed framer-motion useScroll/useTransform for one subtle progress/parallax relation and whileInView/AnimatePresence selection feedback; no perpetual animation, hijacked scroll, opacity-hidden essential text or transforms on sticky ancestors. MotionConfig already respects reduced motion; explicitly avoid large transforms when reduced.
- Keep native link semantics and buttons with aria-pressed, visible keyboard focus, no information available only on hover. Hover may preview, click/focus must select too.
- Home and inner pages must share typography/materials and look designed together. Inner routes should receive substantial layout/typography refinement, not merely an accent color change.
- Put all relevant new styles in signal.css. Coordinator will review rendered pages and may add a targeted refinement stylesheet afterwards. Avoid regressions to content, forms, route focusing or asset base handling.

Run the supplied lint/build commands, fix real failures, and finish with an actual <=250-word report. Do not commit or stage. Do not edit coordinator data/3D files. This is explicitly a full-UI bridge task using Gemini 3.8 Flash High only.
