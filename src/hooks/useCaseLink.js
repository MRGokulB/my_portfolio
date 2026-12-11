import { useLocation, useNavigate } from 'react-router-dom';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let opened = null;

// Called by the project dialog once it is open, so a pending view transition
// captures the plate it morphs into. React Router applies navigations as
// React transitions, so flushSync cannot force this commit.
export function caseOpened() {
  opened?.();
  opened = null;
}

// Opens a project record on the current page. Where the browser supports view
// transitions, the clicked thumbnail (marked `data-vt="<slug>"`) morphs into
// the record's plate. Only that one thumbnail is named, and only for the old
// snapshot; otherwise every named card would float above the dialog.
export function useCaseLink() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  function go(event, slug, extra = {}) {
    if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const next = new URLSearchParams(search);
    next.set('project', slug);
    for (const [key, value] of Object.entries(extra)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const to = { pathname, search: '?' + next };
    const options = { state: { inspection: true } };
    if (!document.startViewTransition || reducedMotion()) {
      navigate(to, options);
      return;
    }
    const thumb = document.querySelector(`[data-vt="${slug}"]`);
    if (thumb) thumb.style.viewTransitionName = 'case-' + slug;
    const transition = document.startViewTransition(
      () =>
        new Promise((resolve) => {
          if (thumb) thumb.style.viewTransitionName = '';
          opened = resolve;
          navigate(to, options);
          window.setTimeout(resolve, 500);
        })
    );
    transition.finished.finally(() => {
      if (thumb) thumb.style.viewTransitionName = '';
    });
  }

  return { go };
}
