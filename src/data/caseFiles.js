// Recruiter-facing metadata + architecture traces. Every step paraphrases a fact already in
// portfolio.js (project description, tags or experience achievements) — nothing invented.
export const caseFiles = {
  1: {
    slug: 'enclavia',
    short: 'Enclavia.ai',
    role: 'Full Stack Software Engineer',
    period: '2025–26',
    steps: [
      { label: 'Prerendered entry', layer: 'interface', detail: 'Build-time prerendered pages give the AI product suite SEO and AEO-ready HTML before any JavaScript runs.' },
      { label: 'Brotli Nginx', layer: 'infrastructure', detail: 'React frontends ship in containers behind custom Brotli-enabled Nginx, deployed to Cloud Run through Cloud Build CI/CD.' },
      { label: 'LLM gateway', layer: 'intelligence', detail: 'One gateway forces schema-shaped outputs, routes across model tiers and accounts token cost per task.' },
      { label: 'Lead agent', layer: 'intelligence', detail: 'A Node.js + Prisma agent uses Claude tool-calling on a cron schedule, with credentials isolated in GCP Secret Manager.' },
    ],
  },
  11: {
    slug: 'proposal-engine',
    short: 'Proposal Capture Engine',
    role: 'Full Stack Software Engineer · Enclavia',
    period: '2025–26',
    steps: [
      { label: 'Intake', layer: 'interface', detail: 'Solicitations enter the capture desk v2, a FastAPI service built for high-reliability proposal capture.' },
      { label: 'Interpret', layer: 'intelligence', detail: 'Solicitation extraction and interpretation turn each document into structured requirements.' },
      { label: 'Retrieve', layer: 'intelligence', detail: 'pgvector semantic search over PostgreSQL finds the relevant context for each requirement.' },
      { label: 'Queue', layer: 'infrastructure', detail: 'Long-running stages run on async durable job queues instead of inside the request.' },
      { label: 'Check + compile', layer: 'infrastructure', detail: 'Compliance checks run, then WeasyPrint compiles a deterministic PDF — same input, same document.' },
    ],
  },
  2: {
    slug: 'ad-compliance',
    short: 'Ad Compliance System',
    plate: 'ad-compliance-plate',
    role: 'Full Stack Developer · Freelance',
    period: '2025',
    steps: [
      { label: 'Task interface', layer: 'interface', detail: 'React + Redux Toolkit client over a Node.js / Express API with MongoDB and Prisma.' },
      { label: 'Session guard', layer: 'infrastructure', detail: 'JWT authentication, CSRF protection and session management on every request.' },
      { label: 'RBAC', layer: 'infrastructure', detail: '6+ roles and 50+ fine-grained permissions decide who can see and change each task.' },
      { label: 'Live updates', layer: 'interface', detail: 'Socket.io pushes task updates and notifications to collaborators instantly.' },
      { label: 'File versions', layer: 'infrastructure', detail: 'Secure file versioning on AWS S3 — credited with a 40% gain in coordination efficiency.' },
    ],
  },
  3: {
    slug: 'gps-management',
    short: 'GPS Management System',
    plate: 'gps-matching-plate',
    role: 'MCA project',
    period: '2023–25',
    steps: [
      { label: 'Upload', layer: 'interface', detail: 'A React.js client for the tender and GPS workflow.' },
      { label: 'Process', layer: 'intelligence', detail: 'Smart document processing with the OpenAI API, served from FastAPI and AWS Lambda.' },
      { label: 'Extract', layer: 'intelligence', detail: 'Keyword extraction turns each document into searchable signals.' },
      { label: 'Match', layer: 'intelligence', detail: 'Candidate matching over the extracted signals, with data kept in MongoDB.' },
    ],
  },
  7: {
    slug: 'mane-mess',
    short: 'Mane Mess',
    role: 'Full Stack Developer',
    period: '2025–now',
    steps: [
      { label: 'Portal', layer: 'interface', detail: 'Responsive React + Tailwind landing page and customer portal, in several languages via i18next.' },
      { label: 'Auth + data', layer: 'infrastructure', detail: 'Firebase handles secure sign-in, subscriptions and real-time data.' },
      { label: 'QR check-in', layer: 'interface', detail: 'A QR-code system records daily tiffin attendance.' },
      { label: 'Admin desk', layer: 'interface', detail: 'A secure admin dashboard manages menus, orders and users.' },
    ],
  },
  9: {
    slug: 'javascript-universe',
    short: 'JavaScript Universe',
    role: 'Independent build',
    period: '',
    steps: [
      { label: 'Shell', layer: 'infrastructure', detail: 'Next.js 16 + TypeScript, organised as micro-frontends.' },
      { label: 'Scroll story', layer: 'interface', detail: 'GSAP ScrollTrigger drives a cinematic, scroll-led narrative.' },
      { label: 'Runtime model', layer: 'intelligence', detail: 'Models V8 internals and the execution context stack.' },
      { label: 'Memory view', layer: 'interface', detail: 'Visualises heap allocations and closures as you scroll.' },
    ],
  },
  10: { slug: 'dsa-universe', short: 'DSA Universe', role: 'Independent build', period: '' },
  6: { slug: 'herbs-magic', short: 'Herbs Magic', role: 'Frontend / Full Stack Developer', period: '2024–25' },
  8: { slug: 'gcon-nanded', short: 'GCON Nanded', role: 'Full Stack Developer', period: '2025' },
};

// Art-directed Higgsfield still lifes for private systems with no public screenshots.
export const plateSources = (name) => {
  const base = `${import.meta.env.BASE_URL}assets/plates/${name}`;
  return { src: `${base}.webp`, small: `${base}-800.webp`, srcSet: `${base}-800.webp 800w, ${base}.webp 1600w` };
};

export const layerLabels = {
  interface: 'Interface',
  intelligence: 'Intelligence',
  infrastructure: 'Infrastructure',
};

export function evidenceFor(project, profileUrl) {
  return {
    live: Boolean(project.liveUrl),
    source: Boolean(project.githubUrl && project.githubUrl !== profileUrl),
  };
}
