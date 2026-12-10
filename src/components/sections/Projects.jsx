import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import ProjectImage from '../ProjectImage';
import { projectGroups } from '../../data/projectGroups';
import { records } from '../../data/projectRecords';

function FeaturedProject({ project }) {
  const title = project.title.split('(')[0].trim();
  const projectRecord = '/?project=' + records[project.id].slug;
  const hasSource = project.githubUrl && project.githubUrl !== portfolioData.personal.social.github;
  return (
    <article className="project-card project-featured" id={'project-' + project.id}>
      <div className="project-art-frame">
        <ProjectImage
          project={project}
          className="project-image"
          alt={title + ' interface'}
          loading="lazy"
        />
      </div>
      <div className="project-details">
        <h3>{title}</h3>
        <span className="project-category">{projectGroups[project.id]}</span>
        <p>{project.description}</p>
        <ul className="project-tags" aria-label="Technologies">
          {project.tags.slice(0, 4).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.liveUrl ? (
            <a
              className="text-link"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={'View ' + title + ' live'}
            >
              View project <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ) : (
            <Link className="text-link" to={projectRecord} state={{ inspection: true }}>
              Open project record <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          )}
          {hasSource && (
            <a
              className="source-link"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={'View ' + title + ' source code'}
            >
              <Github size={16} aria-hidden="true" /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const projects = [1, 9, 11].map((id) =>
    portfolioData.projects.find((project) => project.id === id)
  );
  return (
    <section
      id="projects"
      className="selected-work"
      aria-labelledby="featured-heading"
      tabIndex={-1}
    >
      <div className="container section">
        <div className="section-heading">
          <h2 id="featured-heading">
            Different problems.
            <br />
            Built all the way through.
          </h2>
          <p className="section-aside">
            A closer look at the interfaces, intelligence, and infrastructure I’ve shipped.
          </p>
        </div>
        <div className="project-stack">
          {projects.map((project) => (
            <FeaturedProject key={project.id} project={project} />
          ))}
        </div>
        <div className="work-footer">
          <span>Platforms, experiments, and a few things closer to home.</span>
          <Link to="/works" className="button button-light">
            Explore all {portfolioData.projects.length} projects
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
