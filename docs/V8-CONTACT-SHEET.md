# The Contact Sheet — design notes, 18 November 2026

The homepage answers three questions in order: who made this, what can I try, and what did they build beneath the surface? A portfolio for someone working across frontend and AI needs room for both an immediately legible interface and an invisible backend. That is why the home starts with a person, lets visitors examine finished work, and then changes medium to a drawn pipeline for the private proposal project.

## What the references changed

The Awwwards entry pages and their listed elements were rechecked for this edition. [The earlier live-site research](V7-REFERENCE-AUDIT.md) records which actual interactions were exercised; an award listing alone does not establish how a site performs today.

| Primary reference | Observation | Decision in this edition |
|---|---|---|
| [Miranda — Paper Portfolio](https://www.awwwards.com/sites/miranda-paper-portfolio), SOTD 18 Nov 2021 | Editorial styling and bookshelf-inspired navigation carry the concept across sections. | Choose a different physical medium: a contact sheet. Captions, frame numbers and crops give the materials a common grammar, without forcing horizontal navigation. |
| [Jesper Landberg](https://www.awwwards.com/sites/jesper-landberg-4), SOTD 29 Sep 2026 | The entry singles out home-to-project and project-to-project transitions. | Give an image activated from the cover, light table or sheet a visual handoff into its study in supporting browsers. Preserve normal anchors, back navigation and reduced motion. |
| [G. Colombel](https://www.awwwards.com/sites/g-colombel-portfolio-2026), SOTD 28 Oct 2026 | Transition, carousel and project page are highlighted as separate elements. | Treat the choice of print, the change of crop and the study as distinct states. Keep selection deliberate and give each project its own URL. |
| [Annnimate](https://annnimate.com/), Photo Stack Gallery and Step Wipe | A print stack or a cut can make a state change feel physical. | Layer just one clickable work print over the portrait; allow manual inspection of real screenshots. No commercial assets or code used. |
| [ThreeUI](https://threeui.com/browse?sort=recent), components and shader catalogue | Spatial effects can be scoped to individual objects instead of filling the page. | Concentrate depth in the artifact, preserving a fast DOM portrait, flat project links and readable contact information. |

## Visual and interaction decisions

Porcelain `#F6F5F1` and graphite `#222324` carry the broad surfaces; cobalt `#203EC7` marks identity, selection and navigation. Photographed and captured material supplies additional color. A condensed first name and italic family name read as a two-part signature. The portrait is the supplied photograph, graded and cropped for the film frame, with three local WebP sizes. The smaller overlaid print is a separate link to a real project.

The light table pairs the visual result with a specific implementation note. Overview/detail is controlled by the reader; there is no rotating timer. Case studies distinguish actual public captures, supplied system overviews, and private work described in text. The contact form composes email in the visitor’s mail app; it is not a backend delivery service.

The site uses native scrolling and the existing React/Motion stack. Reduced motion leaves the same states, text and destinations available. A browser that cannot animate between documents still navigates normally. No external image host, paid motion library or generated portrait is required.
