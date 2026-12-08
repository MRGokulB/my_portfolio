import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { findProject, projectLink, projectNumber, records } from '../data/projectRecords';
import IllustrativePlate from './IllustrativePlate';
import ProjectImage from './ProjectImage';

export default function ProjectDetailModal() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const project = findProject(params.get('project'));
  return project ? (
    <Inspection key={project.id} project={project} params={params} location={location} />
  ) : null;
}

function Inspection({ project, params, location }) {
  const dialog = useRef(null);
  const heading = useRef(null);
  const navigate = useNavigate();
  const [copyStatus, setCopyStatus] = useState('');
  const record = records[project.id];
  const steps = record.steps || [];
  const stepParam = params.get('step');
  const step = steps.find(([key]) => key === stepParam) || steps[Number(stepParam) - 1];
  const hasSource = project.githubUrl && project.githubUrl !== portfolioData.personal.social.github;
  const platform = project.id === 1 && params.get('plate') === 'platform';
  const urlFor = (name, value) => {
    const next = new URLSearchParams(params);
    next.delete('plate');
    next.delete('step');
    if (value) next.set(name, value);
    return { pathname: location.pathname, search: '?' + next };
  };
  const close = () => {
    if (location.state?.inspection || location.state?.caseFile) {
      navigate(-1);
    } else {
      const next = new URLSearchParams(params);
      for (const key of ['project', 'plate', 'step']) next.delete(key);
      navigate({ pathname: location.pathname, search: next.toString() }, { replace: true });
    }
  };
  useEffect(() => {
    const panel = dialog.current;
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const root = document.documentElement;
    const previousGutter = root.style.scrollbarGutter;
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable';
    panel.showModal();
    heading.current.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      panel.close();
      document.body.style.overflow = previousOverflow;
      root.style.scrollbarGutter = previousGutter;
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
      setCopyStatus('Link copied');
    } catch {
      setCopyStatus('Select and copy this link');
    }
  }
  function sectionLink(name, value, label, active) {
    return (
      <Link
        key={value || 'overview'}
        to={urlFor(name, value)}
        state={location.state}
        replace
        aria-current={active ? 'location' : undefined}
        onClick={() => setCopyStatus('')}
      >
        {label}
      </Link>
    );
  }
  return (
    <dialog
      ref={dialog}
      className="inspection"
      aria-labelledby="inspection-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
    >
      <article className="inspection-sheet">
        <header className="inspection-bar">
          <span>Project record / {projectNumber(project)}</span>
          <button
            type="button"
            className="icon-action"
            onClick={close}
            aria-label="Close project record"
          >
            <X size={20} />
          </button>
        </header>
        <div className="inspection-body">
          <p className="inspection-credit">
            {record.role}
            {record.period && ' / ' + record.period}
          </p>
          <h2 id="inspection-title" tabIndex={-1} ref={heading}>
            {project.title.split('(')[0].trim()}
          </h2>
          <p className="inspection-result">{record.result}</p>
          <div className="inspection-spread">
            <nav className="inspection-nav" aria-label="Project plates and architecture steps">
              <h3>Evidence</h3>
              {sectionLink(
                'plate',
                '',
                record.plate ? 'Illustrative plate' : 'Project plate',
                !step && !platform
              )}
              {project.id === 1 &&
                sectionLink('plate', 'platform', 'Platform capture', !step && platform)}
              {steps.length > 0 && <h3>Architecture</h3>}
              {steps.map(([key, title], i) =>
                sectionLink(
                  'step',
                  key,
                  String(i + 1).padStart(2, '0') + ' / ' + title,
                  step?.[0] === key
                )
              )}
            </nav>
            <div className="inspection-pane" aria-live="polite" aria-atomic="true">
              {step ? (
                <section className="handoff" key={step[0]}>
                  <header className="handoff-title">
                    <h3>{step[1]}</h3>
                    <span>
                      Stage {steps.indexOf(step) + 1} of {steps.length}
                    </span>
                  </header>
                  <dl>
                    <div>
                      <dt>Input</dt>
                      <dd>{step[2]}</dd>
                    </div>
                    <div>
                      <dt>
                        <ArrowDown size={16} aria-hidden="true" /> Output
                      </dt>
                      <dd>{step[3]}</dd>
                    </div>
                  </dl>
                  <p>{step[4]}</p>
                </section>
              ) : (
                <figure className="inspection-plate">
                  {record.plate ? (
                    <IllustrativePlate name={record.plate} />
                  ) : (
                    <ProjectImage
                      project={project}
                      platform={platform}
                      alt={
                        record.title + (platform ? ' platform landing page' : ' project overview')
                      }
                    />
                  )}
                  <figcaption>
                    {record.plate
                      ? 'Editorial illustration for a private project.'
                      : platform
                        ? 'Enclavia.ai platform landing page.'
                        : project.liveUrl
                          ? 'Captured interface from the public project.'
                          : 'Supplied overview of the private system.'}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
          <p className="inspection-desc">{project.description}</p>
          <ul className="project-tags" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <footer className="inspection-actions">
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
              {project.liveUrl ? 'Visit live project' : 'Request a walkthrough'}{' '}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            {hasSource && (
              <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">
                Source code <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <button className="text-link" type="button" onClick={copyLink}>
              {copyStatus === 'Link copied' ? <Check size={16} /> : <Copy size={16} />} Copy link
            </button>
            <span role="status">{copyStatus}</span>
            {copyStatus === 'Select and copy this link' && (
              <input
                aria-label="Shareable project link"
                value={share.href}
                readOnly
                onFocus={(e) => e.target.select()}
              />
            )}
          </footer>
        </div>
      </article>
    </dialog>
  );
}
