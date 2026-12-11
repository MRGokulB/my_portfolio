import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Github, MonitorPlay, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { findProject, projectLink, projectNumber, records } from '../data/projectRecords';
import { projectGroups } from '../data/projectGroups';
import { specimenFor } from '../data/beneath';
import { drawingFor } from './loupe/drawingFor';
import Specimen from './loupe/Specimen';
import { caseOpened } from '../hooks/useCaseLink';
import IllustrativePlate from './IllustrativePlate';
import ProjectImage from './ProjectImage';

const groupLayer = {
  'AI systems': 'intelligence',
  'Interactive web': 'interface',
  'Full stack': 'infrastructure',
};
const embeddable = new Set(['javascript-universe', 'dsa-universe']);

export default function ProjectDetailModal() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const project = findProject(params.get('project'));
  return project ? (
    <CaseFile key={project.id} project={project} params={params} location={location} />
  ) : null;
}

function CaseFile({ project, params, location }) {
  const dialog = useRef(null);
  const heading = useRef(null);
  const navigate = useNavigate();
  const [copyStatus, setCopyStatus] = useState('');
  const record = records[project.id];
  const steps = record.steps || [];
  const stepParam = params.get('step');
  const stepIndex = Math.max(
    steps.findIndex(([key]) => key === stepParam),
    Number.isInteger(Number(stepParam)) ? Number(stepParam) - 1 : -1
  );
  const step = steps[stepIndex];
  const title = project.title.split('(')[0].trim();
  const hasSource = project.githubUrl && project.githubUrl !== portfolioData.personal.social.github;
  const specimen = specimenFor(record.slug);
  const drawing = drawingFor(record.slug);
  const platform = project.id === 1 && params.get('plate') === 'platform';
  const running = embeddable.has(record.slug) && params.get('run') === '1';
  const group = projectGroups[project.id];

  const urlWith = (changes) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    return { pathname: location.pathname, search: '?' + next };
  };

  const close = () => {
    if (location.state?.inspection || location.state?.caseFile) {
      navigate(-1);
    } else {
      const next = new URLSearchParams(params);
      for (const key of ['project', 'plate', 'step', 'run']) next.delete(key);
      navigate({ pathname: location.pathname, search: next.toString() }, { replace: true });
    }
  };

  // Layout effect: the dialog must be open in the same commit, so a view
  // transition captures the plate it morphs into.
  useLayoutEffect(() => {
    const panel = dialog.current;
    const previous = document.activeElement;
    const root = document.documentElement;
    panel.showModal();
    heading.current.focus({ preventScroll: true });
    root.classList.add('case-open');
    caseOpened();
    return () => {
      panel.close();
      root.classList.remove('case-open');
      const target =
        previous?.isConnected && previous !== document.body
          ? previous
          : document.getElementById('main-content');
      target?.focus({ preventScroll: true });
    };
  }, []);

  const share = new URL(window.location.href);
  share.hash = projectLink(record.slug, step?.[0]) + (platform ? '&plate=platform' : '');
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(share.href);
      setCopyStatus('Link copied.');
    } catch {
      setCopyStatus('Copying is unavailable here. Select the link below.');
    }
  }

  const evidence = running ? (
    <div className="case-live" style={{ viewTransitionName: 'case-' + record.slug }}>
      <iframe
        src={project.liveUrl}
        title={title + ', running live'}
        loading="lazy"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
      />
      <p>
        The live site, running inside this page.{' '}
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          Open it in a new tab
        </a>
        .
      </p>
    </div>
  ) : specimen && drawing && !platform ? (
    <Specimen
      specimen={specimen}
      drawing={drawing}
      vtName={'case-' + record.slug}
      label={'Inspection points on ' + title}
    />
  ) : (
    <figure className="case-plate">
      <div className="case-plate-frame" style={{ viewTransitionName: 'case-' + record.slug }}>
        {record.plate ? (
          <IllustrativePlate name={record.plate} alt={'Illustration for ' + title + ', a private system'} />
        ) : (
          <ProjectImage
            project={project}
            platform={platform}
            alt={title + (platform ? ' platform landing page' : ' interface')}
          />
        )}
      </div>
      <figcaption>
        {record.plate
          ? 'Editorial illustration. The system is private, so there is no public screenshot.'
          : platform
            ? 'Enclavia.ai platform landing page, captured from the live site.'
            : project.liveUrl
              ? 'Captured from the live site.'
              : 'Supplied illustration of a private system. Figures shown in the image are illustrative, not measured.'}
      </figcaption>
    </figure>
  );

  return (
    <dialog
      ref={dialog}
      className="case"
      aria-labelledby="case-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target !== dialog.current) return;
        const box = dialog.current.getBoundingClientRect();
        const inside =
          event.clientX >= box.left &&
          event.clientX <= box.right &&
          event.clientY >= box.top &&
          event.clientY <= box.bottom;
        if (!inside) close();
      }}
    >
      <article className="case-sheet">
        <header className="case-bar">
          <span>
            Project record {projectNumber(project)} of {portfolioData.projects.length}
          </span>
          <button type="button" className="icon-action" onClick={close} aria-label="Close project record">
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="case-body">
          <div className="case-intro">
            <h2 id="case-title" tabIndex={-1} ref={heading}>
              {title}
            </h2>
            <p className="case-result">{record.result}</p>
          </div>
          <dl className="case-spec">
            <div>
              <dt>Role</dt>
              <dd>{record.role}</dd>
            </div>
            {record.period && (
              <div>
                <dt>Period</dt>
                <dd className="num">{record.period}</dd>
              </div>
            )}
            <div>
              <dt>Practice</dt>
              <dd>
                <span className={'case-layer layer-' + groupLayer[group]}>{group}</span>
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.liveUrl ? 'Live' : 'Private'}</dd>
            </div>
          </dl>

          <div className="case-evidence">
            {(embeddable.has(record.slug) || project.id === 1) && (
              <div className="case-views" role="group" aria-label="Evidence view">
                {project.id === 1 && (
                  <>
                    <Link to={urlWith({ plate: '', run: '' })} replace state={location.state} aria-current={!platform ? 'true' : undefined}>
                      Surface and beneath
                    </Link>
                    <Link to={urlWith({ plate: 'platform', run: '' })} replace state={location.state} aria-current={platform ? 'true' : undefined}>
                      Platform capture
                    </Link>
                  </>
                )}
                {embeddable.has(record.slug) && (
                  <>
                    <Link to={urlWith({ run: '' })} replace state={location.state} aria-current={!running ? 'true' : undefined}>
                      Surface and beneath
                    </Link>
                    <Link
                      className="case-run"
                      to={urlWith({ run: '1' })}
                      replace
                      state={location.state}
                      aria-current={running ? 'true' : undefined}
                    >
                      <MonitorPlay size={16} aria-hidden="true" /> Run it here
                    </Link>
                  </>
                )}
              </div>
            )}
            {evidence}
          </div>

          <p className="case-desc">{project.description}</p>

          {steps.length > 0 && (
            <section className="case-steps" aria-labelledby="case-steps-title">
              <h3 id="case-steps-title">How it works</h3>
              <nav className="case-step-list" aria-label="Architecture steps">
                {steps.map(([key, label], i) => (
                  <Link
                    key={key}
                    to={urlWith({ step: step?.[0] === key ? '' : key })}
                    replace
                    state={location.state}
                    aria-current={step?.[0] === key ? 'step' : undefined}
                    onClick={() => setCopyStatus('')}
                  >
                    <span className="num">{String(i + 1).padStart(2, '0')}</span> {label}
                  </Link>
                ))}
              </nav>
              <div className="case-step-panel" aria-live="polite">
                {step ? (
                  <>
                    <p className="case-step-count">
                      Step {stepIndex + 1} of {steps.length}
                    </p>
                    <h4>{step[1]}</h4>
                    <p className="case-step-io">
                      {step[2]} <span aria-hidden="true">→</span>
                      <span className="sr-only"> becomes </span> {step[3]}
                    </p>
                    <p>{step[4]}</p>
                  </>
                ) : (
                  <p className="case-step-hint">
                    Choose a step to see what goes in, what comes out and why.
                  </p>
                )}
              </div>
            </section>
          )}

          <ul className="case-tags" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <footer className="case-actions">
            <a
              className="button button-primary"
              target={project.liveUrl ? '_blank' : undefined}
              rel="noreferrer"
              href={
                project.liveUrl ||
                'mailto:' +
                  portfolioData.personal.email +
                  '?subject=' +
                  encodeURIComponent(record.title + ' walkthrough')
              }
            >
              {project.liveUrl ? 'Visit the live site' : 'Ask for a walkthrough'}
              {project.liveUrl && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
            {hasSource && (
              <a className="button button-light" href={project.githubUrl} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" /> Source code
              </a>
            )}
            <button className="tool-button" type="button" onClick={copyLink}>
              {copyStatus === 'Link copied.' ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              Copy link{step ? ' to this step' : ''}
            </button>
            <span className="case-copy-status" role="status">
              {copyStatus}
            </span>
            {copyStatus && copyStatus !== 'Link copied.' && (
              <input
                aria-label="Shareable project link"
                value={share.href}
                readOnly
                onFocus={(event) => event.target.select()}
              />
            )}
          </footer>
        </div>
      </article>
    </dialog>
  );
}
