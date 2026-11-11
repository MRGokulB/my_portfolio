import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { projectStudies } from '../data/projectStudies';

const studies = portfolioData.projects.map((project) => projectStudies[project.id]);

export default function ProjectPage() {
  const { slug } = useParams();
  const study = studies.find((entry) => entry.slug === slug);

  if (!study) {
    return (
      <section className="project-study study-not-found section container">
        <h1>That project isn’t here.</h1>
        <p>The work directory has all of my available project studies.</p>
        <Link className="button button-primary" to="/works">
          Back to all work <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
    );
  }

  const nextStudy = studies[(studies.indexOf(study) + 1) % studies.length];
  const discussUrl = `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(`Let’s discuss ${study.title}`)}`;

  return (
    <article className="project-study container">
      <header className="project-study-header">
        <Link className="text-link study-back" to="/works">
          <ArrowLeft size={17} aria-hidden="true" /> All work
        </Link>
        <div className="study-title-row">
          <h1>{study.title}</h1>
          <p>{study.intro}</p>
        </div>
        <div className="study-summary-row">
          <dl className="study-meta">
            <div>
              <dt>My role</dt>
              <dd>{study.role}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>{study.category}</dd>
            </div>
          </dl>
          <div className="study-actions">
            <a
              className="button button-primary"
              href={study.liveUrl || discussUrl}
              target={study.liveUrl ? '_blank' : undefined}
              rel={study.liveUrl ? 'noreferrer' : undefined}
            >
              {study.liveUrl ? 'Visit live site' : 'Discuss this project'}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            {study.sourceUrl && (
              <a className="text-link" href={study.sourceUrl} target="_blank" rel="noreferrer">
                <Github size={17} aria-hidden="true" /> View source
              </a>
            )}
          </div>
        </div>
      </header>

      <figure className={`study-figure${study.image ? '' : ' study-figure-notes'}`}>
        {study.image ? (
          <div className="study-image-wrap">
            <img src={study.image} alt={study.imageAlt} width="1280" height="900" />
          </div>
        ) : (
          <div className="study-text-cover">
            <p>{study.coverTitle}</p>
            <ul>
              {study.coverTerms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </div>
        )}
        <figcaption>
          <strong>{study.evidenceLabel}</strong>
          <span>{study.captureNote}</span>
        </figcaption>
      </figure>

      <div className="study-body">
        <section className="study-problem" aria-labelledby="study-problem-title">
          <h2 id="study-problem-title">The problem</h2>
          <p>{study.problem}</p>
        </section>

        <section className="study-contribution" aria-labelledby="study-contribution-title">
          <h2 id="study-contribution-title">My contribution</h2>
          <ul>
            {study.contribution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="study-decisions" aria-labelledby="study-decisions-title">
          <h2 id="study-decisions-title">Engineering choices</h2>
          <ul>
            {study.decisions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="study-technology" aria-labelledby="study-technology-title">
          <h2 id="study-technology-title">Built with</h2>
          <ul>
            {study.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="study-footer">
        <div>
          <h2>Want to talk through the details?</h2>
          <a className="text-link" href={discussUrl}>
            Discuss {study.title} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <Link className="study-next" to={`/works/${nextStudy.slug}`}>
          <span>Next project</span>
          <strong>
            {nextStudy.title}
            <ArrowRight size={24} aria-hidden="true" />
          </strong>
        </Link>
      </footer>
    </article>
  );
}
