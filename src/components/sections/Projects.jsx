import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { featuredStudies } from '../../data/projectStudies';

export default function Projects() {
  return (
    <section
      id="projects"
      className="selected-work section container"
      aria-labelledby="selected-title"
    >
      <div className="section-heading">
        <h2 id="selected-title">
          The work,
          <br />
          up close.
        </h2>
        <p className="section-aside">
          Three different problems.
          <br />
          One connected way of thinking.
        </p>
      </div>
      <div className="featured-studies">
        {featuredStudies.map((study, index) => (
          <article
            key={study.id}
            className={`featured-study featured-study-${index + 1}`}
            id={`project-${study.id}`}
          >
            <Link
              to={`/works/${study.slug}`}
              className="featured-image"
              aria-label={`Read the ${study.title} project study`}
            >
              <img
                src={study.image}
                alt={`${study.title}, actual product capture`}
                width="1280"
                height="800"
                loading="lazy"
              />
              <span className="image-open">
                <ArrowUpRight size={25} aria-hidden="true" />
              </span>
            </Link>
            <div className="featured-copy">
              <div className="featured-title">
                <h3>{study.title}</h3>
                <span>{study.role}</span>
              </div>
              <p className="featured-problem">{study.problem}</p>
              <div className="contribution">
                <span>My contribution</span>
                <p>{study.contribution[0]}</p>
              </div>
              <Link className="text-link" to={`/works/${study.slug}`}>
                Explore the project <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="work-footer">
        <p>There’s more to the picture.</p>
        <Link to="/works" className="button button-primary">
          All projects <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
