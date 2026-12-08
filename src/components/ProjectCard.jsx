import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projectGroups } from '../data/projectGroups';
import { portfolioData } from '../data/portfolio';
import { records, projectNumber } from '../data/projectRecords';
import IllustrativePlate from './IllustrativePlate';
import ProjectImage from './ProjectImage';

export default function ProjectCard({ project, onPreview, current }) {
  const { pathname, search } = useLocation();
  const record = records[project.id];
  const query = new URLSearchParams(search);
  query.set('project', record.slug);
  const to = { pathname, search: '?' + query };
  return (
    <article
      className="record-card"
      id={'project-' + project.id}
      data-previewing={current || undefined}
      onPointerMove={
        onPreview && !current
          ? (event) => {
              if (event.pointerType === 'mouse') onPreview(project.id);
            }
          : undefined
      }
      onFocusCapture={onPreview ? () => onPreview(project.id) : undefined}
    >
      <div className="record-layout">
        <div className="record-image">
          {record.plate ? (
            <IllustrativePlate name={record.plate} />
          ) : (
            <ProjectImage project={project} loading="lazy" />
          )}
        </div>
        <div className="record-copy">
          <h3>
            <Link to={to} state={{ inspection: true }} className="record-link">
              {record.title}
              <span className="sr-only"> project record</span>
            </Link>
          </h3>
          <div className="record-meta">
            <span>File {projectNumber(project)}</span>
            <span>{projectGroups[project.id]}</span>
          </div>
          <p>{record.result}</p>
          <div className="record-credits">
            {record.role}
            {record.period && ' / ' + record.period}
          </div>
          <div className="record-stack">{project.tags.slice(0, 3).join(' / ')}</div>
        </div>
        <div className="record-edge">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Live project<span className="sr-only">, {record.title}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          ) : (
            <span>Private build</span>
          )}
          {project.githubUrl && project.githubUrl !== portfolioData.personal.social.github && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              Source<span className="sr-only">, {record.title}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
