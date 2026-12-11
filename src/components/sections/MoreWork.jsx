import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { records } from '../../data/projectRecords';
import { projectGroups } from '../../data/projectGroups';
import { useCaseLink } from '../../hooks/useCaseLink';
import ProjectImage from '../ProjectImage';
import IllustrativePlate from '../IllustrativePlate';

const ids = [7, 8, 6, 2, 3];
const groupLayer = { 'AI systems': 'intelligence', 'Interactive web': 'interface', 'Full stack': 'infrastructure' };

export default function MoreWork() {
  const { pathname } = useLocation();
  const openCase = useCaseLink();
  return (
    <section className="more-work container section" aria-labelledby="more-title">
      <div className="more-head">
        <h2 id="more-title">Closer to home.</h2>
        <p>Portals, compliance tools and storefronts for real teams, from Nanded to remote clients.</p>
      </div>
      <ul className="more-list">
        {ids.map((id) => {
          const project = portfolioData.projects.find((item) => item.id === id);
          const record = records[id];
          const group = projectGroups[id];
          return (
            <li key={id} className="more-row">
              <div className="more-copy">
                <h3>
                  <Link
                    className="more-link"
                    to={{ pathname, search: '?project=' + record.slug }}
                    state={{ inspection: true }}
                    onClick={(event) => openCase.go(event, record.slug)}
                  >
                    {record.title}
                  </Link>
                </h3>
                <p>{record.result}</p>
              </div>
              <span className={'more-layer layer-' + groupLayer[group]}>{group}</span>
              <span className="more-meta num">
                {record.role}
                {record.period ? ', ' + record.period : ''}
              </span>
              <span className="more-status">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live <ArrowUpRight size={14} aria-hidden="true" />
                    <span className="sr-only">, {record.title} (opens in a new tab)</span>
                  </a>
                ) : (
                  'Private'
                )}
              </span>
              <div
                className="more-thumb"
                aria-hidden="true"
                data-vt={record.slug}
              >
                {record.plate ? (
                  <IllustrativePlate name={record.plate} />
                ) : (
                  <ProjectImage project={project} loading="lazy" />
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <Link className="text-link more-archive" to="/works">
        Browse all {portfolioData.projects.length} projects in the archive
        <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}
