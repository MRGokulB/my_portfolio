import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function AboutPreview() {
  return (
    <section className="about-preview section container">
      <div className="about-preview-portrait">
        <img
          src={`${import.meta.env.BASE_URL}profile.jpg`}
          alt="Gangaprasad Boddawar"
          width="896"
          height="1200"
          loading="lazy"
        />
      </div>
      <div className="about-preview-copy">
        <h2>
          Curious about
          <br />
          the whole thing.
        </h2>
        <p>
          I’m an engineer based in Nanded, India. I like following a problem from the first
          interaction to the services and infrastructure behind it.
        </p>
        <p>
          That curiosity takes me from enterprise AI to interactive learning tools and a tiffin
          service closer to home.
        </p>
        <Link className="text-link" to="/about">
          More about me <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
