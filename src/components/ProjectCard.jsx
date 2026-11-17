import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Github } from 'lucide-react';
import { getProjectStudy } from '../data/projectStudies';

export default function ProjectCard({ project, featured = false }) {
  const study = getProjectStudy(project.id);
  if (!study) return null;

  return (
    <article
      className={`project-card${featured ? ' project-featured' : ''}`}
      id={`project-${project.id}`}
    >
      <Link
        to={`/works/${study.slug}`}
        className={`project-art-frame${study.image ? '' : ' project-art-notes'}`}
        aria-label={
          study.image ? `Read the ${study.title} project study` : undefined
        }
      >
        {study.image ? (
          <img
            className="project-image"
            src={study.image}
            alt={study.imageAlt}
            loading="lazy"
            width="1280"
            height="900"
          />
        ) : (
          <div className="project-note-cover">
            <strong>{study.coverTitle}</strong>
            <ul>
              {study.coverTerms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
            <span>Private project notes</span>
            <span className="sr-only">
              Read the {study.title} project study
            </span>
          </div>
        )}
        <span className="project-art-action" aria-hidden="true">
          <ArrowUpRight size={21} />
        </span>
      </Link>
      <div className="project-details">
        <div className="project-card-heading">
          <h3>
            <Link to={`/works/${study.slug}`}>{study.title}</Link>
          </h3>
          <span className="project-category">{study.category}</span>
        </div>
        <p>{study.intro}</p>
        <ul className="project-tags" aria-label={`${study.title} technologies`}>
          {study.technologies.slice(0, featured ? 4 : 3).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project-links">
          <Link
            className="text-link project-study-link"
            to={`/works/${study.slug}`}
          >
            Read project study
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <div className="project-external-links">
            {study.liveUrl && (
              <a
                className="project-live-link"
                href={study.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Live site: ${study.title}`}
              >
                Live site <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {study.sourceUrl && (
              <a
                className="source-link"
                href={study.sourceUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${study.title} source code`}
              >
                <Github size={16} aria-hidden="true" />
                <span>Source</span>
              </a>
            )}
          </div>
        </div>
        {!study.liveUrl && (
          <p className="project-private-note">
            Private project. Read the engineering notes.
          </p>
        )}
      </div>
    </article>
  );
}
