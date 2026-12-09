import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { ArrowUpRight, FolderOpen, Grid2X2, List } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { projectGroups } from '../../data/projectGroups';
import { records, projectNumber } from '../../data/projectRecords';
import ProjectImage from '../ProjectImage';
import IllustrativePlate from '../IllustrativePlate';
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
  ['index', 'Index', List],
  ['grid', 'Grid', Grid2X2],
  ['folder', 'Folder', FolderOpen],
];

function ArchiveIndex({ projects, params }) {
  const [selected, setSelected] = useState(projects[0].id);
  const current = projects.find((project) => project.id === selected) || projects[0];
  const record = records[current.id];
  const query = new URLSearchParams(params);
  query.set('project', record.slug);
  return (
    <div className="archive-desk">
      <div className="record-index">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            current={project === current}
            onPreview={setSelected}
          />
        ))}
      </div>
      <aside className="archive-preview" aria-label="Selected project preview">
        <div className="preview-cap">
          <span>Project preview</span>
          <span>File {projectNumber(current)}</span>
        </div>
        <Link className="preview-print" to={'?' + query} state={{ inspection: true }}>
          <div className="preview-image" key={record.slug}>
            {record.plate ? (
              <IllustrativePlate name={record.plate} />
            ) : (
              <ProjectImage project={current} />
            )}
          </div>
          <strong>
            {record.title}
            <ArrowUpRight size={22} aria-hidden="true" />
          </strong>
        </Link>
        <p>{record.result}</p>
      </aside>
    </div>
  );
}

export default function WorksDirectory() {
  const [params, setParams] = useSearchParams();
  const filter = categories.find(([slug]) => slug === params.get('filter'))?.[1] || 'All work';
  const volume = categories.find(([slug]) => slug === params.get('volume'))?.[1];
  const view = views.find(([id]) => id === params.get('view'))?.[0] || 'index';
  const projects = portfolioData.projects.filter(
    (p) => filter === 'All work' || projectGroups[p.id] === filter
  );
  function update(key, value, open = false) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: !open, state: open ? { inspection: true } : null });
  }
  return (
    <section className="directory section container">
      <PageHeading
        title="Project"
        accent="catalogue."
        aside={portfolioData.projects.length + ' project records'}
        artwork={
          <div className="archive-prints" aria-hidden="true">
            {['03', '02', '01'].map((number) => (
              <img
                key={number}
                alt=""
                width="720"
                height="720"
                src={import.meta.env.BASE_URL + 'assets/listening-room/sleeve-' + number + '.webp'}
              />
            ))}
          </div>
        }
      >
        Production platforms, independent experiments and software for everyday services.
      </PageHeading>
      <div className="filter-toolbar">
        <div className="project-filters" role="group" aria-label="Filter projects">
          {categories.map(([slug, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={label === filter}
              className={label === filter ? 'filter-active' : ''}
              onClick={() => update('filter', slug)}
            >
              {label}
            </button>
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
                  aria-pressed={view === id}
                  onClick={() => update('view', id)}
                >
                  <Icon size={17} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <h2 className="sr-only">Projects</h2>
      {view === 'folder' ? (
        <ProjectFolioFolder
          initialCategory={filter}
          volume={volume}
          onVolumeChange={(label) =>
            update('volume', categories.find((entry) => entry[1] === label)[0])
          }
          surface="paper"
          autoOpen
          onSelectProject={(project) => update('project', records[project.id].slug, true)}
        />
      ) : view === 'index' ? (
        <ArchiveIndex projects={projects} params={params} />
      ) : (
        <div className="record-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
