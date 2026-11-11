import { portfolioData } from './portfolio';
import { projectGroups } from './projectGroups';

const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;
const publicCaptureNote =
  'Capture of the public project site. The live site may have changed since this image was taken.';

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
    imageAlt: 'Enclavia.ai public website capture',
    evidenceLabel: 'Public website',
    captureNote: publicCaptureNote,
    delivery:
      'An enterprise product spanning the interface, AI services, data, and cloud delivery.',
  },
  9: {
    slug: 'javascript-universe',
    title: 'JavaScript Universe',
    intro: 'A closer look at what JavaScript is doing underneath the code.',
    role: 'Interactive web development',
    problem:
      'Execution contexts, memory, and closures are difficult to understand from definitions alone. This learning platform makes those runtime mechanics visible through interactive explanations.',
    contribution: [
      'Built a Next.js and TypeScript learning experience centered on JavaScript runtime internals.',
      'Created visual explanations for execution-context stacks, heap memory allocations, and closures.',
      'Used GSAP ScrollTrigger to connect the learning narrative with changing runtime visuals.',
    ],
    decisions: [
      'Pair runtime explanations with visible execution and memory states so the reader can connect a concept to its mechanics.',
      'Use scroll storytelling for a guided sequence while retaining a readable learning interface.',
      'Organize the experience through micro-frontends rather than one undifferentiated lesson page.',
    ],
    image: asset('js-universe-v3.png'),
    imageAlt: 'JavaScript Universe public learning interface capture',
    evidenceLabel: 'Live experience and source',
    captureNote: publicCaptureNote,
    delivery: 'An interactive learning environment for execution, memory, and closures.',
  },
  10: {
    slug: 'dsa-universe',
    title: 'DSA Universe',
    intro: 'Algorithms explained through the memory they use and the steps they take.',
    role: 'Interactive web development',
    problem:
      'An algorithm’s output does not explain how it works. DSA Universe connects data-structure operations to memory, pointer arithmetic, and the intermediate steps behind the result.',
    contribution: [
      'Built a Next.js and TypeScript algorithm-learning experience in a decoupled micro-frontend monorepo.',
      'Developed reactive visualizations for contiguous memory allocation, pointer arithmetic, and cycle detection.',
      'Used GSAP animations to present algorithmic mechanics as inspectable visual sequences.',
    ],
    decisions: [
      'Show the mechanics of an operation alongside the higher-level data structure.',
      'Explain memory layout and pointers rather than reducing each algorithm to a changing array of values.',
      'Separate learning experiences through a micro-frontend architecture.',
    ],
    image: asset('dsa-universe-v3.png'),
    imageAlt: 'DSA Universe public algorithm learning interface capture',
    evidenceLabel: 'Live experience and source',
    captureNote: publicCaptureNote,
    delivery:
      'A visual learning platform connecting algorithms with their underlying memory behavior.',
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
    intro: 'Shared task management, with clear permissions and real-time coordination.',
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
    delivery: 'A collaboration and compliance platform with permission-aware workflows.',
  },
  3: {
    slug: 'gps-management',
    title: 'GPS Management',
    intro: 'AI-assisted document processing for tender and candidate workflows.',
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
    coverTerms: ['Document processing', 'Keyword extraction', 'Candidate matching'],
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
    imageAlt: 'Herbs Magic public e-commerce website capture',
    evidenceLabel: 'Public storefront',
    captureNote: publicCaptureNote,
    delivery:
      'A production e-commerce frontend supported by responsive components and API-driven data.',
  },
  7: {
    slug: 'mane-mess',
    title: 'Mane Mess',
    intro: 'A local tiffin service, connected from subscription to daily tracking.',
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
    image: asset('mane-mess-v3.png'),
    imageAlt: 'Mane Mess public tiffin-service website capture',
    evidenceLabel: 'Public service website',
    captureNote: publicCaptureNote,
    delivery: 'A connected service with customer access, administrative tools, and daily tracking.',
  },
  8: {
    slug: 'gcon-nanded',
    title: 'GCON Nanded',
    intro: 'An official college website built for information that people need to find.',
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
    imageAlt: 'Government College of Nursing Nanded public website capture',
    evidenceLabel: 'Official public website',
    captureNote: publicCaptureNote,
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
        project.githubUrl && project.githubUrl !== portfolioData.personal.social.github
          ? project.githubUrl
          : null,
    },
  ])
);

export const getProjectStudy = (id) => projectStudies[id];
export const featuredStudies = [1, 9, 7].map(getProjectStudy);
