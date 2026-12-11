import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Github, MonitorPlay } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { records } from '../../data/projectRecords';
import { useCaseLink } from '../../hooks/useCaseLink';

const ids = [9, 10];

export default function UniversePair() {
  const { pathname } = useLocation();
  const openCase = useCaseLink();
  return (
    <section className="universe container section" aria-labelledby="universe-title">
      <div className="universe-head">
        <h2 id="universe-title">Tools that show what sits beneath code.</h2>
        <p>
          Two independent builds. Both run live: open either one inside its case file, or on its
          own site.
        </p>
      </div>
      <div className="universe-grid">
        {ids.map((id) => {
          const project = portfolioData.projects.find((item) => item.id === id);
          const record = records[id];
          return (
            <article key={id} className="universe-card">
              <div
                className="universe-shots"
                data-vt={record.slug}
              >
                <img
                  className="universe-desktop"
                  src={project.image}
                  width="1440"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  alt={record.title + ' home page on a desktop screen'}
                />
                <img
                  className="universe-phone"
                  src={project.mobileImage}
                  width="390"
                  height="844"
                  loading="lazy"
                  decoding="async"
                  alt={record.title + ' home page on a phone'}
                />
              </div>
              <h3>{record.title}</h3>
              <p className="universe-result">{record.result}</p>
              <ul className="universe-tags" aria-label="Technologies">
                {project.tags.slice(0, 3).map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="universe-actions">
                <Link
                  className="tool-button tool-button-strong"
                  to={{ pathname, search: `?project=${record.slug}&run=1` }}
                  state={{ inspection: true }}
                  onClick={(event) => openCase.go(event, record.slug, { run: '1' })}
                >
                  <MonitorPlay size={16} aria-hidden="true" /> Run it here
                </Link>
                <Link
                  className="tool-button"
                  to={{ pathname, search: `?project=${record.slug}` }}
                  state={{ inspection: true }}
                  onClick={(event) => openCase.go(event, record.slug)}
                >
                  Case file
                </Link>
                <a className="tool-button" href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live site <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only">, {record.title} (opens in a new tab)</span>
                </a>
                <a className="tool-button" href={project.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={15} aria-hidden="true" /> Source
                  <span className="sr-only">, {record.title} (opens in a new tab)</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
