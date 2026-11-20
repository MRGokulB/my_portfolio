import { portfolioData } from './portfolio';
import { projectGroups } from './projectGroups';

const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

const studies = {
  1: {
    slug: 'enclavia',
    title: 'Enclavia.ai',
    intro: 'Enterprise AI, with the web and cloud foundations to support it.',
    role: 'Full-stack software engineer',
    problem:
      'An enterprise AI platform needs more than an interface. Its public pages need discoverable content, its product needs clear service boundaries, and its frontend needs a reproducible path to deployment.',
    contribution: [
      'Built React interfaces and build-time prerendering for the platform’s SEO and answer-engine discovery architecture.',
      'Containerized frontends with custom Brotli-enabled Nginx configurations, deployed on Google Cloud Run.',
      'Worked across Python/FastAPI services, PostgreSQL/pgvector, and automated Cloud Build delivery.',
    ],
    decisions: [
      'Generate discoverable page content at build time rather than treating search visibility as a separate finishing task.',
      'Package frontend delivery in containers so application assets and serving configuration travel together.',
      'Use a modular product suite, with interfaces, AI services, and data as distinct parts of the system.',
    ],
    image: asset('enclavia-showcase.jpg'),
    imageAlt: 'Enclavia’s Intelligence OS product page with an overview diagram and links by sector',
    evidenceLabel: 'Public website',
    captureNote: 'The public Intelligence OS overview introduces the product by sector. The deployment work described below happens behind this page.',
    delivery:
      'An enterprise product spanning the interface, AI services, data, and cloud delivery.',
  },
  9: {
    slug: 'javascript-universe',
    title: 'JavaScript Universe',
    intro:
      'An interactive learning platform for JavaScript execution contexts, memory and lexical closures.',
    role: 'Interactive web development',
    problem:
      'Execution contexts, memory and closures are difficult to understand from definitions alone. This learning platform uses conceptual simulations to connect explanations with visual states.',
    contribution: [
      'Architected Next.js 16 and TypeScript micro-frontends centered on JavaScript runtime internals and memory stages.',
      'Engineered interactive instruments for execution context stacks, heap allocations, the Temporal Dead Zone, and garbage collection simulation.',
      'Integrated GSAP ScrollTrigger and Framer Motion for scroll storytelling and educational visualizations.',
    ],
    decisions: [
      'Pair runtime explanations with simulated execution and memory states so users can connect syntax to the concepts.',
      'Organize the learning experience around editorial storytelling and interactive instruments.',
      'Decouple deep-dive topics (Variables, Scope, Event Loop) into dedicated micro-frontends with unified brand identity.',
    ],
    image: asset('cinema/js-light-lesson.webp'),
    indexImage: asset('cinema/js-light-hub.webp'),
    indexImageAlt: 'JavaScript Universe homepage in light mode with Variables & Memory selected above a paired code and memory view',
    imageAlt:
      'JavaScript Universe variables module showing a conceptual stack and heap simulation',
    evidenceLabel: 'Live experience and source',
    captureNote:
      'Variables, step 3 of 5: let alias = user. Two names point to one object. The addresses illustrate the lesson; they are not measured runtime data.',
    artifactUrl: 'https://variables-pi.vercel.app/#scene-memory',
    artifactLinkLabel: 'Explore the memory lesson',
    delivery:
      'An interactive learning environment for execution contexts, memory, TDZ, and closures.',
  },
  10: {
    slug: 'dsa-universe',
    title: 'DSA Universe',
    intro:
      'An algorithm learning platform with step-by-step visual models of data structures, references and cycle detection.',
    role: 'Interactive web development & algorithmic engineering',
    problem:
      'An algorithm’s final output does not explain its internal mechanics. DSA Universe connects data structure operations to conceptual memory layouts, pointer chains and step-by-step state transitions.',
    contribution: [
      'Built a Next.js 16 and TypeScript algorithm learning platform spanning 7 interactive micro-frontends in a monorepo.',
      'Developed reactive visualizers for contiguous memory allocation, pointer arithmetic, binary tree traversals, and Floyd cycle detection.',
      'Built visual memory models and execution step controllers with GSAP.',
    ],
    decisions: [
      'Visualize conceptual memory layouts and pointer references alongside algorithm operations.',
      'Structure each algorithm category as an independent micro-frontend for modular scalability.',
      'Keep visual state changes connected to the operation being explained.',
    ],
    image: asset('cinema/dsa-light-lesson.webp'),
    imageAlt: 'DSA Universe Trees lesson in light mode, with node 30 highlighted during a search for 40',
    artifactUrl: 'https://home-two-rust.vercel.app/',
    artifactLinkLabel: 'Open DSA Universe',
    evidenceLabel: 'Live experience and source',
    captureNote: 'Choose Trees, then Next Search Step. On step 2 of 3 the search reaches 30. Because 40 is larger, the next branch is on the right.',
    delivery:
      'A visual learning platform connecting algorithms with conceptual memory models and execution steps.',
  },
  11: {
    slug: 'proposal-capture',
    title: 'Proposal Capture',
    intro: 'From solicitation documents to a repeatable proposal workflow.',
    role: 'Full-stack and AI systems engineering',
    problem:
      'Proposal work combines document interpretation, relevant context, longer-running processing, and a consistent final artifact. The system brings those responsibilities into an orchestrated workflow.',
    contribution: [
      'Architected a capture desk with FastAPI and PostgreSQL/pgvector for solicitation extraction, semantic retrieval, and compliance checks.',
      'Used durable asynchronous job queues to coordinate background processing.',
      'Implemented deterministic PDF compilation with WeasyPrint as the workflow’s document output.',
    ],
    decisions: [
      'Use semantic retrieval to bring relevant context into the proposal workflow.',
      'Coordinate longer-running work through durable jobs, with background processing distinct from request handling.',
      'Keep PDF compilation deterministic so document generation is a defined stage of the pipeline.',
    ],
    image: asset('proposal-compliance-engine.jpg'),
    imageAlt: 'Supplied conceptual overview of the Proposal Capture system',
    evidenceLabel: 'Private project, supplied system overview',
    captureNote:
      'Supplied system overview, not a live application capture. No client documents or private application screens are displayed.',
    delivery:
      'A document workflow connecting interpretation, retrieval, durable jobs, and PDF compilation.',
  },
  2: {
    slug: 'advertisement-compliance',
    title: 'Advertisement Compliance',
    intro:
      'Shared task management, with clear permissions and real-time coordination.',
    role: 'Full-stack developer',
    problem:
      'A compliance workspace needs to support people with different responsibilities while keeping tasks, files, and collaboration in sync. Access control and shared state are central to that workflow.',
    contribution: [
      'Built the platform with React, Redux Toolkit, Node.js, Express, and MongoDB with Prisma.',
      'Implemented role-based access, JWT authentication, CSRF protection, and session management.',
      'Integrated Socket.io task updates and notifications, with file versioning through AWS S3.',
    ],
    decisions: [
      'Model access through roles and fine-grained permissions rather than treating every signed-in user alike.',
      'Use WebSockets to deliver task updates and notifications to collaborators.',
      'Keep file versioning alongside the shared task workflow.',
    ],
    image: null,
    coverTitle: 'Shared work.\nClear responsibilities.',
    coverTerms: ['Role-based access', 'Live task updates', 'File versioning'],
    evidenceLabel: 'Private project notes',
    captureNote:
      'Text-based project notes. No application screenshot or client data is shown for this private project.',
    delivery:
      'A collaboration and compliance platform with permission-aware workflows.',
  },
  3: {
    slug: 'gps-management',
    title: 'GPS Management',
    intro:
      'AI-assisted document processing for tender and candidate workflows.',
    role: 'Full-stack development',
    problem:
      'Tender and candidate workflows require useful information to be found inside documents. This project combines a web interface with extraction and matching capabilities.',
    contribution: [
      'Built a React interface connected to a Python/FastAPI backend.',
      'Integrated AI-assisted document processing, keyword extraction, and candidate matching.',
      'Used MongoDB, the OpenAI API, AWS Lambda, and Vercel within the project’s stack.',
    ],
    decisions: [
      'Connect extracted document information to a matching workflow instead of leaving it as isolated text.',
      'Separate the React experience from the Python API and document-processing capabilities.',
    ],
    image: null,
    coverTitle: 'Documents in.\nUseful context out.',
    coverTerms: [
      'Document processing',
      'Keyword extraction',
      'Candidate matching',
    ],
    evidenceLabel: 'Private project notes',
    captureNote:
      'Text-based project notes. The project’s supplied title is retained; it describes a document and candidate workflow, not a location-tracking demonstration.',
    delivery: 'An AI-assisted tender and document-management experience.',
  },
  6: {
    slug: 'herbs-magic',
    title: 'Herbs Magic',
    intro: 'A responsive e-commerce interface, from browsing through checkout.',
    role: 'Frontend / full-stack developer',
    problem:
      'An e-commerce interface has to coordinate product content, client state, and responsive layouts across the customer journey. This work focused on the frontend and its data flows.',
    contribution: [
      'Developed responsive React and Tailwind CSS component architectures for the production storefront.',
      'Integrated REST APIs and centralized client-state caching for page and route data.',
      'Worked on image compression, cross-browser rendering, and mobile viewport behavior across checkout flows.',
    ],
    decisions: [
      'Centralize cached client state to avoid unnecessary repeat data requests.',
      'Treat responsive behavior, image delivery, and cross-browser rendering as part of the storefront implementation.',
    ],
    image: asset('herbs-magic-v3.png'),
    imageAlt: 'Herbs Magic storefront with a seasonal campaign above the Best Sellers shelf',
    evidenceLabel: 'Public storefront',
    captureNote: 'The campaign leads directly into Best Sellers. Product search and category navigation stay above the photography.',
    delivery:
      'A production e-commerce frontend supported by responsive components and API-driven data.',
  },
  7: {
    slug: 'mane-mess',
    title: 'Mane Mess',
    intro:
      'A local tiffin service, connected from subscription to daily tracking.',
    role: 'Full-stack developer',
    problem:
      'A tiffin service needs customer access, subscription management, and day-to-day operational tools. Mane Mess brings those parts into one customer and administrative experience.',
    contribution: [
      'Built responsive customer-facing pages and a user portal with React and Tailwind CSS.',
      'Developed an admin dashboard for menu management, order tracking, and user oversight.',
      'Integrated Firebase authentication, QR-based daily tiffin tracking, and multilingual support with i18next.',
    ],
    decisions: [
      'Give customers and administrators interfaces suited to their different tasks.',
      'Use QR codes as the interaction for daily tracking.',
      'Provide multilingual support for the service’s local customer base.',
    ],
    image: asset('cinema/mane-home.webp'),
    imageAlt: 'Mane Mess shows a Royal Thali beside links to the menu and meal plans',
    evidenceLabel: 'Public service website',
    captureNote: 'The Royal Thali gives “View Menu” and “Our Plans” a concrete meal to refer to. QR attendance is part of the service, outside this public view.',
    delivery:
      'A connected service with customer access, administrative tools, and daily tracking.',
  },
  8: {
    slug: 'gcon-nanded',
    title: 'GCON Nanded',
    intro:
      'An official college website built for information that people need to find.',
    role: 'Full-stack developer',
    problem:
      'Government College of Nursing, Nanded needed an official web presence for college information, administrative notices, and student updates, accessible across screen sizes.',
    contribution: [
      'Designed, developed, and hosted the official college website.',
      'Built a responsive React and Tailwind CSS interface with a Node.js backend.',
      'Implemented file uploads and content delivery for administrative notices and student updates, and maintained the hosting infrastructure.',
    ],
    decisions: [
      'Organize the site around college information and updates rather than treating it only as a promotional landing page.',
      'Include administrative upload capabilities alongside the public-facing experience.',
      'Carry the implementation through deployment and hosting maintenance.',
    ],
    image: asset('gcon-nanded-v3.png'),
    imageAlt: 'GCON Nanded homepage with a college group photograph beneath the Academics and Admissions navigation',
    evidenceLabel: 'Official public website',
    captureNote: 'The college’s group photograph introduces the institution. Academics and Admissions sit together above it, separate from the Admin Portal.',
    delivery:
      'An official institutional website with public information and administrative content delivery.',
  },
};

// Descriptions come from the supplied portfolio records. No outcome metrics,
// client quotes, credentials, or resolved résumé discrepancies are inferred.
export const projectStudies = Object.fromEntries(
  portfolioData.projects.map((project) => [
    project.id,
    {
      ...studies[project.id],
      id: project.id,
      projectId: project.id,
      category: projectGroups[project.id],
      technologies: project.tags,
      liveUrl: project.liveUrl || null,
      sourceUrl:
        project.githubUrl &&
        project.githubUrl !== portfolioData.personal.social.github
          ? project.githubUrl
          : null,
    },
  ]),
);

export const getProjectStudy = (id) => projectStudies[id];
export const featuredStudies = [1, 9, 7].map(getProjectStudy);
