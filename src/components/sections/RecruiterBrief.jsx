import { Download, Linkedin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import CopyButton from '../CopyButton';

const { personal } = portfolioData;

// The 10-second scan: role, depth, stack, location and the two actions recruiters actually take.
export default function RecruiterBrief() {
  return (
    <section className="recruiter-brief container" aria-labelledby="brief-title">
      <h2 id="brief-title" className="sr-only">
        At a glance
      </h2>
      <dl className="brief-grid">
        <div>
          <dt>(Role)</dt>
          <dd>Full stack &amp; AI engineer</dd>
        </div>
        <div>
          <dt>(Depth)</dt>
          <dd>2+ years shipping production systems</dd>
        </div>
        <div>
          <dt>(Core stack)</dt>
          <dd>React 19 · Next.js · TypeScript · FastAPI · PostgreSQL + pgvector · Cloud Run</dd>
        </div>
        <div>
          <dt>(Base)</dt>
          <dd>Nanded, India · US Eastern overlap</dd>
        </div>
      </dl>
      <div className="brief-actions">
        <a className="button button-primary" href={personal.resume} download="Gangaprasad-Boddawar-Resume.pdf">
          <Download size={16} aria-hidden="true" />
          Résumé (PDF)
        </a>
        <CopyButton
          className="button button-light"
          text={personal.email}
          label="Copy email"
          done="Email copied"
          fallbackHref={`mailto:${personal.email}`}
        />
        <a className="button button-light" href={personal.social.linkedin} target="_blank" rel="noreferrer">
          <Linkedin size={16} aria-hidden="true" />
          LinkedIn
        </a>
      </div>
    </section>
  );
}
