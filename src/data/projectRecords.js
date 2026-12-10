import { portfolioData } from './portfolio';

// Each handoff follows the project descriptions and work history in portfolio.js.
export const records = {
  1: {
    slug: 'enclavia',
    title: 'Enclavia.ai',
    role: 'Full stack engineer',
    period: '2025–26',
    result: 'Prerendered product pages and containerized delivery for an enterprise AI platform.',
    steps: [
      [
        'render',
        'Prerender',
        'React pages',
        'Static HTML',
        'Product pages are rendered at build time so search engines can read their content on the first request.',
      ],
      [
        'package',
        'Package',
        'Built frontend',
        'Nginx container',
        'A custom Nginx image serves the frontend with Brotli compression.',
      ],
      [
        'deploy',
        'Deploy',
        'Container image',
        'Cloud Run service',
        'Cloud Build automates delivery of the containerized frontend to Google Cloud Run.',
      ],
    ],
  },
  11: {
    slug: 'proposal-engine',
    title: 'Proposal Capture Engine',
    role: 'Full stack engineer, Enclavia',
    period: '2025–26',
    result: 'Turns solicitation documents into checked proposals and reproducible PDFs.',
    steps: [
      [
        'intake',
        'Interpret',
        'Solicitation document',
        'Requirements',
        'The capture desk uses FastAPI to handle the solicitation and extract the requirements a proposal needs to address.',
      ],
      [
        'retrieve',
        'Retrieve',
        'Requirements',
        'Relevant context',
        'Semantic search in PostgreSQL with pgvector retrieves supporting material for the solicitation.',
      ],
      [
        'queue',
        'Queue',
        'Processing work',
        'Durable job',
        'Long-running work moves onto a durable asynchronous queue so processing can continue beyond the web request.',
      ],
      [
        'compile',
        'Compile',
        'Checked proposal',
        'Compiled PDF',
        'After compliance checks, WeasyPrint compiles the proposal into a deterministic PDF.',
      ],
    ],
  },
  2: {
    slug: 'ad-compliance',
    title: 'Advertisement Compliance',
    role: 'Full stack developer, freelance',
    period: '2025',
    result: 'Gives reviewers role-based task access, live updates and versioned files.',
    plate: 'ad-compliance-plate',
    steps: [
      [
        'authorize',
        'Authorize',
        'Signed-in user',
        'Allowed actions',
        'Role-based access separates responsibilities across six or more roles and over fifty fine-grained permissions.',
      ],
      [
        'notify',
        'Notify',
        'Task update',
        'Collaborator notification',
        'Socket.io delivers task updates and notifications to connected collaborators.',
      ],
      [
        'version',
        'Version',
        'Uploaded file',
        'Versioned asset',
        'AWS S3 keeps versions of files so reviewers can track changing material.',
      ],
    ],
  },
  3: {
    slug: 'gps-management',
    title: 'GPS Management System',
    role: 'MCA project',
    period: '2023–25',
    result: 'Extracts keywords from tender documents for candidate matching.',
    plate: 'gps-matching-plate',
    steps: [
      [
        'process',
        'Process',
        'Tender documents',
        'Processed text',
        'The system processes tender documents using FastAPI and the OpenAI API.',
      ],
      [
        'extract',
        'Extract',
        'Processed text',
        'Keywords',
        'Keyword extraction identifies signals used in the matching workflow.',
      ],
      [
        'match',
        'Match',
        'Extracted signals',
        'Candidate matches',
        'The matching workflow pairs document requirements with candidate information.',
      ],
    ],
  },
  7: {
    slug: 'mane-mess',
    title: 'Mane Mess',
    role: 'Full stack developer',
    period: '2025–present',
    result: 'Connects tiffin subscriptions, daily QR check-ins and a shared admin desk.',
    steps: [
      [
        'subscribe',
        'Subscribe',
        'Customer account',
        'Subscription',
        'A multilingual React portal supports customers and their tiffin subscriptions. Firebase provides authentication and real-time data.',
      ],
      [
        'check-in',
        'Check in',
        'QR scan',
        'Daily tiffin record',
        'QR-based tracking records daily attendance for the tiffin service.',
      ],
      [
        'manage',
        'Manage',
        'Service activity',
        'Admin view',
        'A secure admin dashboard groups menu management, order tracking and customer oversight.',
      ],
    ],
  },
  9: {
    slug: 'javascript-universe',
    title: 'JavaScript Universe',
    role: 'Independent build',
    result: 'Makes execution contexts, heap allocations and closures visible as you scroll.',
  },
  10: {
    slug: 'dsa-universe',
    title: 'DSA Universe',
    role: 'Independent build',
    result:
      'Visualizes memory layout, pointer arithmetic and cycle detection across micro-frontends.',
  },
  6: {
    slug: 'herbs-magic',
    title: 'Herbs Magic',
    role: 'Frontend developer',
    period: '2024–25',
    result: 'Connects a responsive storefront to REST APIs with client-side caching.',
  },
  8: {
    slug: 'gcon-nanded',
    title: 'GCON Nanded',
    role: 'Full stack developer',
    period: '2025',
    result:
      'Gives college staff a way to publish notices and students a responsive site to read them.',
  },
};

export function findProject(slug) {
  return portfolioData.projects.find((project) => records[project.id].slug === slug);
}

export function projectNumber(project) {
  return String(portfolioData.projects.indexOf(project) + 1).padStart(2, '0');
}

export function projectLink(slug, step) {
  const query = new URLSearchParams({ project: slug });
  if (step) query.set('step', step);
  return '/works?' + query;
}
