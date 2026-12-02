import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';

export default function ProjectInspectorModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement;
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (prevFocus instanceof HTMLElement) prevFocus.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="inspector-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={onClose}
    >
      <div className="inspector-panel" onClick={(e) => e.stopPropagation()}>
        <div className="inspector-header">
          <div>
            <h2 id="inspector-title">{project.title}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="inspector-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="inspector-body">
          {project.image ? (
            <figure className="inspector-figure">
              <img src={project.image} alt={project.title} width="1200" height="750" />
            </figure>
          ) : (
            <div className="inspector-blueprint">
              <h3>System specification</h3>
              <p>Private enterprise architecture. Public UI screenshots withheld under client NDA.</p>
              {project.systemArchitecture && (
                <ul>
                  {project.systemArchitecture.map((node) => (
                    <li key={node}>{node}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <p className="inspector-description">{project.description}</p>

          <ul className="inspector-tags" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className="inspector-links">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="button button-primary">
                <span>Visit live site</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-quiet"
              >
                <Github size={16} aria-hidden="true" />
                <span>View source</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
