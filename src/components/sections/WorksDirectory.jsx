import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { FolderOpen, Grid2X2, List } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { projectGroups } from '../../data/projectGroups';
import { records } from '../../data/projectRecords';
import ProjectCard from '../ProjectCard';
import ProjectFolioFolder from '../visuals/ProjectFolioFolder';
import PageHeading from '../PageHeading';

const categories = [
  ['', 'All work'],
  ['ai', 'AI systems'],
  ['full-stack', 'Full stack'],
  ['interactive', 'Interactive web'],
];
const views = [
  ['folder', 'Folder', FolderOpen],
  ['index', 'Ledger', List],
  ['grid', 'Grid', Grid2X2],
];

export default function WorksDirectory() {
  const [params, setParams] = useSearchParams();
  const reduced = useReducedMotion();
  const view = views.find(([id]) => id === params.get('view'))?.[0] || 'folder';
  const categoryKey = params.get('filter') ?? (view === 'folder' ? params.get('volume') : '');
  const filter = categories.find(([slug]) => slug === categoryKey)?.[1] || 'All work';
  const projects = portfolioData.projects.filter(
    (p) => filter === 'All work' || projectGroups[p.id] === filter
  );
  function update(key, value, open = false) {
    const next = new URLSearchParams(params);
    if (key === 'view' || key === 'filter') {
      if (key === 'view' && categoryKey) next.set('filter', categoryKey);
      next.delete('volume');
    }
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: !open, state: open ? { inspection: true } : null });
  }
  return (
    <section className="directory section container">
      <PageHeading
        title="Things I’ve"
        accent="made work."
        aside={portfolioData.projects.length + ' projects across web, AI & cloud'}
      >
        Enterprise AI, learning tools, and everyday services. Different problems, built from the
        interface down to the infrastructure.
      </PageHeading>
      <div className="filter-toolbar">
        <div className="project-filters" role="group" aria-label="Filter projects">
          {categories.map(([slug, label]) => (
            <motion.button
              key={label}
              type="button"
              aria-pressed={label === filter}
              className={label === filter ? 'filter-active' : ''}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              onClick={() => update('filter', slug)}
            >
              {label}
            </motion.button>
          ))}
        </div>
        <div className="directory-tools">
          <p className="project-count" role="status">
            {projects.length} projects
            {view === 'folder' && filter === 'All work' && ' in 3 folders'}
          </p>
          <div className="view-switch" role="group" aria-label="Project layout">
            {views.map((option) => {
              const [id, label, Icon] = option;
              return (
                <button
                  key={id}
                  type="button"
                  aria-label={label + ' view'}
                  title={label + ' view'}
                  aria-pressed={view === id}
                  onClick={() => update('view', id === 'folder' ? '' : id)}
                >
                  {view === id && (
                    <motion.span
                      className="view-selection"
                      layoutId="work-view-selection"
                      transition={
                        reduced ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 36 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <Icon size={17} aria-hidden="true" />
                  {view === id && <span className="view-name">{label}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <h2 className="sr-only">Projects</h2>
      {view === 'folder' ? (
        <ProjectFolioFolder
          category={filter}
          onSelectProject={(project) => update('project', records[project.id].slug, true)}
        />
      ) : (
        <div className={view === 'grid' ? 'record-grid' : 'record-index'}>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              layoutKey={view + filter}
            />
          ))}
        </div>
      )}
    </section>
  );
}
