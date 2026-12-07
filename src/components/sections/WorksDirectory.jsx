import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import ProjectCard from '../ProjectCard';
import ProjectFolioFolder from '../visuals/ProjectFolioFolder';
import { projectGroups } from '../../data/projectGroups';
import { caseFiles, evidenceFor, plateSources } from '../../data/caseFiles';
import { useCaseFile } from '../../hooks/useCaseFile';
import PageHeading from '../PageHeading';
import { FolderOpen, Grid2X2, List } from 'lucide-react';

const categories = [
  { label: 'All work', slug: '' },
  { label: 'AI systems', slug: 'ai' },
  { label: 'Full stack', slug: 'full-stack' },
  { label: 'Interactive web', slug: 'interactive' },
];
const views = [
  { id: 'grid', label: 'Grid view', Icon: Grid2X2 },
  { id: 'index', label: 'Index view', Icon: List },
  { id: 'folder', label: 'Folder view', Icon: FolderOpen },
];
const pad = (n) => String(n).padStart(2, '0');

function ProjectIndex({ projects, hrefFor }) {
  return (
    <div className="specimen-index">
      <div className="specimen-head" aria-hidden="true">
        <span>No.</span>
        <span>Project</span>
        <span>Role</span>
        <span>Year</span>
        <span>Stack</span>
        <span>Evidence</span>
      </div>
      <ol>
        {projects.map((project, index) => {
          const file = caseFiles[project.id] || {};
          const evidence = evidenceFor(project, portfolioData.personal.social.github);
          return (
            <li key={project.id}>
              <Link className="specimen-row" to={hrefFor(project)} state={{ caseFile: true }}>
                <span className="specimen-no">({pad(index + 1)})</span>
                <span className="specimen-name">{file.short || project.title}</span>
                <span className="specimen-role">{file.role}</span>
                <span className="specimen-year">{file.period || '—'}</span>
                <span className="specimen-stack">{project.tags.slice(0, 3).join(' · ')}</span>
                <span className={evidence.live ? 'evidence evidence-live' : 'evidence'}>
                  {evidence.live ? '[Live]' : '[Private]'}
                  {evidence.source && ' [Source]'}
                  {file.steps && ' [Trace]'}
                </span>
                {(project.image || file.plate) && (
                  <img
                    className="specimen-thumb"
                    src={project.image || plateSources(file.plate).small}
                    alt=""
                    loading="lazy"
                    width="320"
                    height="200"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function WorksDirectory() {
  const { params, write, hrefFor, open } = useCaseFile();
  const reducedMotion = useReducedMotion();
  // Filter + view live in the URL (replace, not push): shareable and restored on Back.
  const category = categories.find((item) => item.slug === (params.get('filter') || '')) || categories[0];
  const view = views.some((item) => item.id === params.get('view')) ? params.get('view') : 'grid';
  const filter = category.label;
  const projects = portfolioData.projects.filter(
    (project) => filter === 'All work' || projectGroups[project.id] === filter
  );
  return (
    <section className="directory section container">
      <PageHeading
        title="Things I’ve"
        accent="made work."
        aside={`${portfolioData.projects.length} projects across web, AI & cloud`}
      >
        Enterprise AI, learning tools, and everyday services. Different problems, built from the
        interface down to the infrastructure.
      </PageHeading>
      <div className="filter-toolbar">
        <div className="project-filters" role="group" aria-label="Filter projects">
          {categories.map((item) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={filter === item.label}
              onClick={() => write({ filter: item.slug }, { replace: true })}
              className={filter === item.label ? 'filter-active' : ''}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="directory-tools">
          <p className="project-count" role="status">
            {projects.length} projects
          </p>
          <div className="view-switch" role="group" aria-label="Project layout">
            {views.map((item) => {
              const Icon = item.Icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.label}
                  aria-pressed={view === item.id}
                  onClick={() => write({ view: item.id === 'grid' ? null : item.id }, { replace: true })}
                >
                  <Icon size={item.id === 'index' ? 19 : 17} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <h2 className="sr-only">Projects</h2>
      {view === 'folder' ? (
        <ProjectFolioFolder initialCategory={filter} surface="paper" autoOpen onSelectProject={open} />
      ) : (
        <motion.div
          key={`${filter}-${view}`}
          initial={reducedMotion ? false : { y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {view === 'index' ? (
            <ProjectIndex projects={projects} hrefFor={hrefFor} />
          ) : (
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </motion.div>
      )}
    </section>
  );
}
