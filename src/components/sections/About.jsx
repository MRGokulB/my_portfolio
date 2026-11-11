import { ArrowUpRight, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import PageHeading from '../PageHeading';

export default function About() {
  const { personal } = portfolioData;

  return (
    <section className="v5-person section container" aria-labelledby="person-title">
      <PageHeading title="The person behind" accent="the products." />
      <div className="v5-person-layout">
        <figure className="v5-person-portrait">
          <img
            src={`${import.meta.env.BASE_URL}profile.jpg`}
            alt="Gangaprasad Boddawar"
            width="896"
            height="1200"
          />
          <figcaption>
            <span>Gangaprasad Boddawar</span>
            <span>
              <MapPin size={15} aria-hidden="true" /> Nanded, India
            </span>
          </figcaption>
        </figure>
        <div className="v5-person-copy">
          <h2 id="person-title">I like knowing how the pieces fit.</h2>
          <p className="v5-person-lead">
            I’m Gangaprasad, a full stack engineer building across interfaces, AI workflows, and the
            systems underneath.
          </p>
          <p>
            My work moves between React and Next.js interfaces, Python and Node.js services,
            PostgreSQL, and cloud deployments. Sometimes that means making complex ideas easier to
            learn. Sometimes it means making an everyday service easier to run.
          </p>
          <p>
            I enjoy following a problem through the whole product: what someone needs to do, how the
            interface helps them, and what has to happen behind it.
          </p>
          <dl className="v5-person-facts">
            <div>
              <dt>Based in</dt>
              <dd>Nanded, Maharashtra</dd>
            </div>
            <div>
              <dt>Working with</dt>
              <dd>India and remote teams</dd>
            </div>
            <div>
              <dt>Building across</dt>
              <dd>Web, AI, and cloud</dd>
            </div>
            <div>
              <dt>Remote overlap</dt>
              <dd>US Eastern time</dd>
            </div>
          </dl>
          <a
            className="button button-primary"
            href={personal.resume}
            target="_blank"
            rel="noreferrer"
          >
            View my résumé <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
