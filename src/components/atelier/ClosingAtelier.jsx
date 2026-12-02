import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export default function ClosingAtelier() {
  return (
    <section className="closing-atelier" aria-labelledby="closing-title">
      <div className="closing-grain" aria-hidden="true" />
      <div className="container closing-atelier-inner">
        <div className="closing-headline-col">
          <h2 id="closing-title">
            A product to build.
            <br />A team to join.
          </h2>
        </div>
        <div className="closing-action-col">
          <p>
            Open to full stack and AI engineering roles as well as select architecture commissions.
          </p>
          <div className="closing-actions">
            <Link to="/contact" className="button button-primary">
              <span>Let’s talk</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a href={`mailto:${portfolioData.personal.email}`} className="closing-email-link">
              {portfolioData.personal.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
