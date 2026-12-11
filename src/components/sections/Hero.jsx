import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { specimens } from '../../data/beneath';
import { EnclaviaBeneath } from '../loupe/Drawings';
import Specimen from '../loupe/Specimen';
import { useCaseLink } from '../../hooks/useCaseLink';

export default function Hero() {
  const { personal } = portfolioData;
  const { pathname } = useLocation();
  const openCase = useCaseLink();
  return (
    <section className="hero-look container" aria-labelledby="hero-title">
      <div className="hero-look-copy">
        <h1 id="hero-title">Gangaprasad Boddawar builds AI products and the systems beneath them.</h1>
        <p className="hero-look-lede">
          Full stack and AI engineer. React and Next.js on the surface; FastAPI, PostgreSQL with
          pgvector and Cloud Run underneath. Most recently at Enclavia.
        </p>
        <div className="hero-look-actions">
          <Link to="/works" className="button button-primary">
            See the work
          </Link>
          <a className="button button-light" href={`mailto:${personal.email}`}>
            Email me
          </a>
        </div>
      </div>
      <Specimen
        specimen={specimens.enclavia}
        drawing={<EnclaviaBeneath />}
        priority
        thumbSlug="enclavia"
        label="Inspection points on Enclavia.ai"
        actions={
          <Link
            className="tool-button tool-button-strong"
            to={{ pathname, search: '?project=enclavia' }}
            state={{ inspection: true }}
            onClick={(event) => openCase.go(event, 'enclavia')}
          >
            Open the Enclavia case <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        }
      />
    </section>
  );
}
