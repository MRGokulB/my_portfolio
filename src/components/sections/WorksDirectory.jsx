import { useState } from 'react';
import { ArrowUpRight, Grid2X2, List } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { projectGroups } from '../../data/projectGroups';
import ProjectInspectorModal from '../atelier/ProjectInspectorModal';

const categories = ['All work', 'AI systems', 'Full stack', 'Interactive web'];

export default function WorksDirectory() {
  const [filter, setFilter] = useState('All work');
  const [view, setView] = useState('grid');
  const [selected, setSelected] = useState(null);

  const projects = portfolioData.projects.filter(
    (project) => filter === 'All work' || projectGroups[project.id] === filter
  );

  return (
    <section className="works-atelier container">
      <header className="atelier-page-head">
        <div className="atelier-head-main">
          <h1>Things I’ve made work.</h1>
          <p className="atelier-head-lead">
            AI pipelines, runtime visualizers, and live platforms shipped to production.
          </p>
        </div>
        <span className="atelier-head-meta num">
          {portfolioData.projects.length} builds across web, AI &amp; cloud
        </span>
      </header>

      <div className="works-toolbar">
        <div className="works-filters" role="group" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              className={filter === category ? 'is-active' : ''}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="works-tools">
          <p className="works-count num" role="status">
            {projects.length} projects
          </p>
          <div className="works-view-toggle" role="group" aria-label="Project layout">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
            >
              <Grid2X2 size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === 'list'}
              onClick={() => setView('list')}
            >
              <List size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className={`works-catalog${view === 'list' ? ' is-list' : ''}`}>
        {projects.map((project, index) => (
          <article key={project.id} className="work-entry">
            <button
              type="button"
              className="work-entry-media"
              onClick={() => setSelected(project)}
              aria-label={`Inspect ${project.title}`}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  width="960"
                  height="600"
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
              ) : (
                <div className="work-blueprint">
                  <span className="work-blueprint-kind">Private system record</span>
                  <strong>{project.title}</strong>
                  {project.systemArchitecture && (
                    <ul>
                      {project.systemArchitecture.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </button>

            <div className="work-entry-body">
              <div className="work-entry-top">
                <span className="work-entry-group">{projectGroups[project.id]}</span>
                <span className="work-entry-num num">0{index + 1}</span>
              </div>
              <h2>
                <button
                  type="button"
                  className="work-title-btn"
                  onClick={() => setSelected(project)}
                >
                  {project.title}
                </button>
              </h2>
              <p>{project.description}</p>
              <ul className="work-entry-tags">
                {project.tags.slice(0, 4).map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="work-entry-actions">
                <button
                  type="button"
                  className="work-inspect-link"
                  onClick={() => setSelected(project)}
                >
                  <span>Inspect architecture</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="work-external-link"
                  >
                    <span>Live site</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectInspectorModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
