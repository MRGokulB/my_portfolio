import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Introduction() {
  return (
    <section className="engineering-note" aria-labelledby="engineering-title">
      <div className="container engineering-grid">
        <div className="engineering-copy">
          <h2 id="engineering-title">
            Beyond the
            <br />
            visible interface.
          </h2>
          <p>
            For Proposal Capture, I connected solicitation interpretation, semantic retrieval,
            durable jobs, and deterministic PDF generation.
          </p>
          <Link className="text-link" to="/works/proposal-capture">
            Read the engineering story <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="engineering-flow" aria-label="Proposal Capture conceptual workflow">
          <div>
            <span>Interpret</span>
            <p>Solicitation requirements</p>
          </div>
          <div>
            <span>Retrieve</span>
            <p>PostgreSQL & pgvector</p>
          </div>
          <div>
            <span>Orchestrate</span>
            <p>Durable background jobs</p>
          </div>
          <div>
            <span>Compile</span>
            <p>Deterministic PDFs</p>
          </div>
          <p className="flow-caption">
            An explanatory workflow, based on the project’s documented capabilities.
          </p>
        </div>
      </div>
    </section>
  );
}
