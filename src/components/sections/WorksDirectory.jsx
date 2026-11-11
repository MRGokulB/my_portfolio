import { useState } from 'react';
import { Grid2X2, List } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { projectGroups } from '../../data/projectGroups';
import ProjectCard from '../ProjectCard';

const categories = ['All work', 'AI systems', 'Full stack', 'Interactive web'];

export default function WorksDirectory() {
  const [filter, setFilter] = useState('All work');
  const [view, setView] = useState('grid');
  const projects = portfolioData.projects.filter(
    (project) => filter === 'All work' || projectGroups[project.id] === filter
  );

  return (
    <section className="directory section container" aria-labelledby="directory-title">
      <header className="directory-heading">
        <h1 id="directory-title">
          The work.
          <br />
          The thinking behind it.
        </h1>
        <div>
          <p>
            Enterprise AI, interactive learning, and services for everyday life. A closer look at
            what I built and the engineering choices behind it.
          </p>
          <span>{portfolioData.projects.length} projects across web, AI, and cloud</span>
        </div>
      </header>

      <div className="filter-toolbar">
        <div className="project-filters" role="group" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={filter === category ? 'filter-active' : ''}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="directory-tools">
          <p className="project-count" role="status" aria-live="polite">
            {projects.length} projects
          </p>
          <div className="view-switch" role="group" aria-label="Project layout">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
            >
              <Grid2X2 size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === 'list'}
              onClick={() => setView('list')}
            >
              <List size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <h2 className="sr-only">Projects</h2>
      <div className={`project-grid${view === 'list' ? ' project-list' : ''}`}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <p className="directory-evidence-note">
        Public projects include site captures and direct links. Private projects use clearly labeled
        overviews or written notes.
      </p>
    </section>
  );
}
