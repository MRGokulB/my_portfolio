import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { caseFiles } from '../data/caseFiles';

const bySlug = Object.fromEntries(
  portfolioData.projects.map((project) => [caseFiles[project.id]?.slug, project])
);

export const slugFor = (project) => caseFiles[project.id]?.slug;

// Canonical share URL: always the Works archive, so a recruiter lands on the full index.
export function shareUrlFor(project, step) {
  const base = window.location.href.split('#')[0];
  const query = new URLSearchParams({ project: slugFor(project) });
  if (step) query.set('step', String(step));
  return `${base}#/works?${query}`;
}

// URL is the single source of truth for which case file / step is open, so every
// inspection state is deep-linkable, survives reload and closes on Back.
export function useCaseFile() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const project = bySlug[params.get('project')] || null;
  const stepCount = project ? caseFiles[project.id]?.steps?.length || 0 : 0;
  const rawStep = Number.parseInt(params.get('step'), 10);
  const step = stepCount ? Math.min(Math.max(Number.isFinite(rawStep) ? rawStep : 1, 1), stepCount) : 0;

  const write = (patch, options) =>
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      Object.entries(patch).forEach(([key, value]) =>
        value == null || value === '' ? next.delete(key) : next.set(key, String(value))
      );
      return next;
    }, options);

  const hrefFor = (target, targetStep) => {
    const next = new URLSearchParams(params);
    next.set('project', slugFor(target));
    if (targetStep) next.set('step', String(targetStep));
    else next.delete('step');
    return { pathname: location.pathname, search: `?${next}` };
  };

  return {
    project,
    step,
    params,
    write,
    hrefFor,
    open: (target, targetStep) =>
      navigate(hrefFor(target, targetStep), { state: { caseFile: true } }),
    // Opened in-app → pop the history entry; arrived via shared link → just drop the params.
    close: () =>
      location.state?.caseFile
        ? navigate(-1)
        : write({ project: null, step: null }, { replace: true }),
    setStep: (value) => write({ step: value }, { replace: true, state: location.state }),
  };
}
