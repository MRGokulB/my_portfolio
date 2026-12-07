import { useEffect } from 'react';
import { ArrowUpRight, ChevronRight, Github, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { projectGroups } from '../data/projectGroups';

const diagrams = {
  2: {
    mark: 'Permissions,\nwithout friction.',
    steps: ['Roles', 'Tasks', 'Updates'],
    caption: 'Role-based collaboration and compliance tracking',
  },
  3: {
    mark: 'Find the\nright match.',
    steps: ['Documents', 'AI extraction', 'Matching'],
    caption: 'Document processing and candidate matching',
  },
};

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const title = project.title.split('(')[0].trim();
  const category = projectGroups[project.id] || 'Selected system';
  const hasRepository =
    project.githubUrl && project.githubUrl !== portfolioData.personal.social.github;
  const specData = diagrams[project.id];
  const specTone =
    category === 'AI systems' ? 'ai' : category === 'Full stack' ? 'full' : 'web';

  return (
    <div
      className="project-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="project-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="project-modal-header">
          <div>
            <span className="project-modal-kicker">{category}</span>
            <h2 id="project-modal-title">{title}</h2>
          </div>
          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="project-modal-media">
          {project.image ? (
            <img
              src={project.image}
              alt={`${title} website screenshot`}
              width="1280"
              height="900"
            />
          ) : specData ? (
            <div
              className={`project-art project-spec spec-${specTone}`}
              role="img"
              aria-label={`Illustrative overview: ${specData.caption}`}
            >
              <span className="spec-mark">
                {specData.mark.split('\n').map((line, index) => (
                  <span key={line}>
                    {index > 0 && <br />}
                    {line}
                  </span>
                ))}
              </span>
              <div className="spec-route">
                {specData.steps.map((step, index) => (
                  <span key={step}>
                    {step}
                    {index < 2 && <ChevronRight size={13} aria-hidden="true" />}
                  </span>
                ))}
              </div>
              <span className="spec-caption">System overview: {specData.caption}</span>
            </div>
          ) : null}
        </div>

        <p className="project-modal-desc">{project.description}</p>

        <ul className="project-tags" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="project-modal-actions">
          {project.liveUrl ? (
            <a
              className="button button-primary"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit live site
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ) : (
            <a
              className="button button-primary"
              href={`mailto:${portfolioData.personal.email}?subject=${encodeURIComponent('Architecture walkthrough: ' + title)}`}
            >
              Discuss architecture
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          {hasRepository && (
            <a
              className="button button-light"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} aria-hidden="true" />
              Source code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
