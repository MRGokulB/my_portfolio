import { portfolioData } from './portfolio';
import { getProjectStudy } from './projectStudies';

export const signalIdentity = {
  name: portfolioData.personal.name,
  role: 'Full-stack & AI engineer',
  statement: 'I build the whole path.',
  description:
    'From the interface people use to the systems that make it work.',
  email: portfolioData.personal.email,
  resume: portfolioData.personal.resume,
  portrait: `${import.meta.env.BASE_URL}profile.jpg`,
};
export const traceStages = [
  {
    id: 'extract',
    label: 'Extract',
    title: 'Make the document useful.',
    text: 'FastAPI processing turns solicitation documents into structured information for the proposal workflow.',
    tool: 'Python / FastAPI',
    artifact: 'Structured requirements',
  },
  {
    id: 'retrieve',
    label: 'Retrieve',
    title: 'Bring the right context.',
    text: 'PostgreSQL and pgvector connect the request with relevant context through semantic retrieval.',
    tool: 'PostgreSQL / pgvector',
    artifact: 'Relevant context',
  },
  {
    id: 'queue',
    label: 'Queue',
    title: 'Give long work a durable path.',
    text: 'Asynchronous jobs coordinate the processing stages separately from the web request.',
    tool: 'Durable job queues',
    artifact: 'Coordinated processing',
  },
  {
    id: 'compile',
    label: 'Compile',
    title: 'Finish with a defined artifact.',
    text: 'WeasyPrint compiles the proposal into a repeatable PDF output stage.',
    tool: 'WeasyPrint',
    artifact: 'Proposal PDF',
  },
];
export const signalProjects = [9, 1, 11, 7].map((id) => {
  const study = getProjectStudy(id);
  return { ...study, href: `/works/${study.slug}` };
});
export const signalCareer = [1, 3, 5]
  .map((id) => portfolioData.experience.find((job) => job.id === id))
  .filter(Boolean);
