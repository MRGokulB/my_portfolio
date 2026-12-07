import { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronRight, Github, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { projectGroups } from '../data/projectGroups';
import { caseFiles, evidenceFor } from '../data/caseFiles';
import { shareUrlFor, useCaseFile } from '../hooks/useCaseFile';
import SystemTrace from './SystemTrace';
import CopyButton from './CopyButton';
import IllustrativePlate from './IllustrativePlate';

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

// One case-file dialog for the whole site, driven by ?project=<slug>&step=<n>.
// Native <dialog>: focus containment, Esc, inert page and focus return come from the platform.
export default function ProjectDetailModal() {
  const { project, step, close, setStep } = useCaseFile();
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project) {
      if (!dialog.open) dialog.showModal();
      // New case (incl. Back/Forward between cases): start at the top and land on the title,
      // not the close button, so screen readers announce the case file first.
      dialog.scrollTop = 0;
      dialog.querySelector('h2')?.focus();
    } else if (dialog.open) dialog.close();
  }, [project]);

  const file = project ? caseFiles[project.id] : null;
  const title = project ? project.title.split('(')[0].trim() : '';
  const evidence = project ? evidenceFor(project, portfolioData.personal.social.github) : {};
  const specData = project ? diagrams[project.id] : null;
  const category = project ? projectGroups[project.id] || 'Selected system' : '';
  const specTone = category === 'AI systems' ? 'ai' : category === 'Full stack' ? 'full' : 'web';

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby="case-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      // Platform-initiated close (e.g. a repeated Esc Chrome won't let us cancel) → sync the URL.
      onClose={() => project && close()}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        const inside =
          event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
        if (!inside) close(); // backdrop only — ignores clicks on the dialog's own scrollbar
      }}
    >
      {project && (
        <div className="case-dialog-body">
          <header className="project-modal-header">
            <div>
              <p className="case-kicker">
                <span>{category}</span>
                {file?.period && <span>{file.period}</span>}
                <span className={evidence.live ? 'evidence evidence-live' : 'evidence'}>
                  {evidence.live ? '[Live]' : '[Private build]'}
                </span>
              </p>
              <h2 id="case-dialog-title" tabIndex={-1}>
                {title}
              </h2>
              {file?.role && <p className="case-role">{file.role}</p>}
            </div>
            <button
              type="button"
              className="project-modal-close"
              onClick={close}
              aria-label="Close case file"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div className="project-modal-media">
            {project.image ? (
              <img src={project.image} alt={`${title} interface screenshot`} width="1280" height="900" />
            ) : file?.plate ? (
              <IllustrativePlate name={file.plate} sizes="(max-width: 760px) 100vw, 840px" eager />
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
                  {specData.steps.map((item, index) => (
                    <span key={item}>
                      {item}
                      {index < 2 && <ChevronRight size={13} aria-hidden="true" />}
                    </span>
                  ))}
                </div>
                <span className="spec-caption">System overview: {specData.caption}</span>
              </div>
            ) : null}
          </div>

          <p className="project-modal-desc">{project.description}</p>

          {file?.steps && (
            <section className="case-trace" aria-labelledby="case-trace-title">
              <h3 id="case-trace-title" className="case-section-title">
                Architecture, traced
              </h3>
              <SystemTrace steps={file.steps} step={step} onStep={setStep} title={title} />
            </section>
          )}

          <ul className="project-tags" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className="project-modal-actions">
            {project.liveUrl ? (
              <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                Visit live site
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ) : (
              <a
                className="button button-primary"
                href={`mailto:${portfolioData.personal.email}?subject=${encodeURIComponent('Architecture walkthrough: ' + title)}`}
              >
                Request a walkthrough
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
            {evidence.source && (
              <a className="button button-light" href={project.githubUrl} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" />
                Source code
              </a>
            )}
            <CopyButton
              className="button button-light"
              text={shareUrlFor(project, file?.steps ? step : 0)}
              label={file?.steps ? 'Copy link to this stage' : 'Copy link'}
              done="Link copied"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
