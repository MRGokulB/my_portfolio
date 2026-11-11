import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ContactBanner() {
  return (
    <section className="contact-banner container">
      <div>
        <h2>
          A product to build.
          <br />A team to join.
        </h2>
        <p>Considering a full stack or AI engineer for your team?</p>
      </div>
      <Link to="/contact" className="button button-primary">
        Let’s talk <ArrowUpRight size={20} aria-hidden="true" />
      </Link>
    </section>
  );
}
