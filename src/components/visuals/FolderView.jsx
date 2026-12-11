import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { records } from '../../data/projectRecords';
import { useCaseLink } from '../../hooks/useCaseLink';
import IllustrativePlate from '../IllustrativePlate';
import ProjectImage from '../ProjectImage';

const VOLUMES = [
  { id: 'AI systems', code: 'Vol 01', note: 'Enterprise retrieval, compliance and cloud', layer: 'intelligence', ids: [1, 11, 3] },
  { id: 'Interactive web', code: 'Vol 02', note: 'Visual runtimes, motion and commerce', layer: 'interface', ids: [9, 10, 6] },
  { id: 'Full stack', code: 'Vol 03', note: 'Portals, permissions and hosting', layer: 'infrastructure', ids: [7, 8, 2] },
];

export default function FolderView({ category }) {
  return (
    <div className="folders">
      {VOLUMES.filter((volume) => category === 'All work' || category === volume.id).map((volume) => (
        <Folder key={volume.id} volume={volume} />
      ))}
    </div>
  );
}

function Folder({ volume }) {
  const id = useId();
  const reduced = useReducedMotion();
  const { pathname, search } = useLocation();
  const openCase = useCaseLink();
  const ref = useRef(null);
  const touched = useRef(false);
  const [open, setOpen] = useState(Boolean(reduced));
  const projects = volume.ids.map((pid) => portfolioData.projects.find((p) => p.id === pid));

  // Each folder opens itself once, the first time most of it is on screen.
  useEffect(() => {
    if (reduced) {
      setOpen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !touched.current) {
          touched.current = true;
          setOpen(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section ref={ref} className={'folder layer-' + volume.layer} data-open={open} aria-labelledby={id + 'h'}>
      <div className="folder-head">
        <h3 id={id + 'h'} className="folder-tab">
          <span className="num">{volume.code}</span> {volume.id}
        </h3>
        <p className="folder-note">{volume.note}</p>
        <button
          type="button"
          className="tool-button"
          aria-expanded={open}
          aria-controls={id + 't'}
          onClick={() => {
            touched.current = true;
            setOpen((value) => !value);
          }}
        >
          {open ? 'Close' : 'Open'}
          <span className="folder-btn-tail"> folder</span>
        </button>
      </div>
      <div className="folder-body">
        <div className="folder-tray" id={id + 't'} inert={!open}>
          <ul className="folder-prints">
            {projects.map((project) => {
              const record = records[project.id];
              const next = new URLSearchParams(search);
              next.set('project', record.slug);
              return (
                <li key={project.id} className="folder-print">
                  <Link
                    to={{ pathname, search: '?' + next }}
                    state={{ inspection: true }}
                    onClick={(event) => openCase.go(event, record.slug)}
                  >
                    <span
                      className="folder-thumb"
                      data-vt={record.slug}
                    >
                      {record.plate ? (
                        <IllustrativePlate name={record.plate} />
                      ) : (
                        <ProjectImage project={project} loading="lazy" />
                      )}
                    </span>
                    <strong>{record.title}</strong>
                    <span className="folder-result">{record.result}</span>
                    <span className="folder-meta">
                      {project.liveUrl ? 'Live' : 'Private'}
                      {record.period ? ', ' + record.period : ''}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="folder-cover" aria-hidden="true">
          <div className="folder-card">
            <span className="num">{volume.code}</span>
            <strong>{volume.id}</strong>
            <ol>
              {projects.map((project) => (
                <li key={project.id}>{records[project.id].title}</li>
              ))}
            </ol>
          </div>
          <span className="folder-count">{projects.length} builds inside</span>
        </div>
      </div>
    </section>
  );
}
