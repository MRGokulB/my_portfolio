import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { projectStudies } from '../data/projectStudies';

const studies = portfolioData.projects.map(
  (project) => projectStudies[project.id],
);

export default function ProjectPage() {
  const { slug } = useParams();
  const study = studies.find((entry) => entry.slug === slug);

  if (!study) {
    return (
      <section className="signal-study-not-found container">
        <h1>That project isn’t here.</h1>
        <p>The work directory has all of my available project studies.</p>
        <Link className="signal-button signal-button-primary" to="/works">
          Back to all work <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
    );
  }

  const nextStudy = studies[(studies.indexOf(study) + 1) % studies.length];
  const discussUrl = `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(`Let’s discuss ${study.title}`)}`;

  return (
    <article className="project-study signal-study container">
      <header className="project-study-header signal-study-header">
        <Link className="signal-study-back" to="/works">
          <ArrowLeft size={16} aria-hidden="true" /> All work
        </Link>
        <div className="signal-study-title-block">
          <span className="signal-eyebrow">{study.category}</span>
          <h1 className="signal-study-title">{study.title}</h1>
          <p className="signal-study-delivery">
            <span>What I delivered</span>
            {study.delivery}
          </p>
        </div>

        <div className="signal-study-meta-bar">
          <dl className="signal-study-meta-grid">
            <div className="signal-meta-item">
              <dt>My role</dt>
              <dd>{study.role}</dd>
            </div>
            {study.technologies && study.technologies.length > 0 && (
              <div className="signal-meta-item signal-meta-span">
                <dt>Key technologies</dt>
                <dd>{study.technologies.slice(0, 5).join(' · ')}</dd>
              </div>
            )}
          </dl>

          <div className="signal-study-actions">
            <a
              className="signal-button signal-button-primary"
              href={study.liveUrl || discussUrl}
              target={study.liveUrl ? '_blank' : undefined}
              rel={study.liveUrl ? 'noreferrer' : undefined}
            >
              {study.liveUrl ? 'Visit live site' : 'Discuss this project'}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            {study.sourceUrl && (
              <a
                className="signal-button signal-button-outline"
                href={study.sourceUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} aria-hidden="true" /> View source
              </a>
            )}
          </div>
        </div>
      </header>

      <figure
        className={`signal-study-figure${study.image ? '' : ' signal-study-figure-notes'}`}
      >
        {study.image ? (
          <div className="signal-study-image-wrap">
            <img
              src={study.image}
              alt={study.imageAlt}
              width="1280"
              height="900"
            />
          </div>
        ) : (
          <div className="signal-study-text-cover">
            <p className="signal-cover-title">{study.coverTitle}</p>
            <ul className="signal-cover-terms">
              {study.coverTerms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </div>
        )}
        <figcaption className="signal-study-figcaption">
          <strong>{study.evidenceLabel}</strong>
          <span>{study.captureNote}</span>
        </figcaption>
      </figure>

      <div className="signal-study-body">
        <section
          className="signal-study-section signal-study-problem"
          aria-labelledby="study-problem-title"
        >
          <h2 id="study-problem-title" className="signal-section-title">
            The problem
          </h2>
          <p className="signal-section-prose">{study.problem}</p>
        </section>

        <section
          className="signal-study-section signal-study-contribution"
          aria-labelledby="study-contribution-title"
        >
          <h2 id="study-contribution-title" className="signal-section-title">
            My contribution
          </h2>
          <ul className="signal-bullet-list">
            {study.contribution.map((item) => (
              <li key={item} className="signal-bullet-item">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section
          className="signal-study-section signal-study-decisions"
          aria-labelledby="study-decisions-title"
        >
          <h2 id="study-decisions-title" className="signal-section-title">
            Engineering choices
          </h2>
          <ul className="signal-bullet-list">
            {study.decisions.map((item) => (
              <li key={item} className="signal-bullet-item">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section
          className="signal-study-section signal-study-technology"
          aria-labelledby="study-technology-title"
        >
          <h2 id="study-technology-title" className="signal-section-title">
            Built with
          </h2>
          <ul className="signal-tag-list">
            {study.technologies.map((technology) => (
              <li key={technology} className="signal-pill">
                {technology}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="signal-study-footer">
        <div className="signal-study-discuss">
          <span className="signal-eyebrow">Direct conversation</span>
          <h3 className="signal-discuss-title">
            Want to talk through the architecture or implementation details?
          </h3>
          <a className="signal-button signal-button-primary" href={discussUrl}>
            Discuss {study.title} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <Link
          className="signal-study-next-card"
          to={`/works/${nextStudy.slug}`}
        >
          <span className="signal-next-label">Next case study</span>
          <strong className="signal-next-title">
            {nextStudy.title}
            <ArrowRight size={20} aria-hidden="true" />
          </strong>
        </Link>
      </footer>
    </article>
  );
}
