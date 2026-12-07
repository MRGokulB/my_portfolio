import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import BuildStack from '../visuals/BuildStack';

const heroEase = [0.16, 1, 0.3, 1];

export default function Hero() {
  const reduced = useReducedMotion();
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-heading">
        <h1 id="hero-title">
          <span className="hero-line-mask">
            <motion.span
              className="hero-line-inner"
              initial={reduced ? false : { y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.65, ease: heroEase }}
            >
              From first click
            </motion.span>
          </span>
          <span className="hero-line-mask">
            <motion.span
              className="hero-line-inner"
              initial={reduced ? false : { y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.72, delay: 0.08, ease: heroEase }}
            >
              to final deploy.
            </motion.span>
          </span>
        </h1>
        <motion.div
          className="hero-intro"
          initial={reduced ? false : { y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.68, delay: 0.14, ease: heroEase }}
        >
          <p>I’m Gangaprasad. I build interfaces, AI, and the cloud systems underneath.</p>
          <div className="hero-actions">
            <Link to="/works" className="button button-primary">
              Explore my work
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a
              href={portfolioData.personal.resume}
              target="_blank"
              rel="noreferrer"
              className="resume-link"
            >
              View résumé
            </a>
          </div>
        </motion.div>
      </div>
      <BuildStack />
      <div className="hero-bottom">
        <span>Full stack engineer. Based in India.</span>
        <button
          className="scroll-prompt"
          type="button"
          onClick={() =>
            document
              .getElementById('projects')
              ?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
          }
        >
          A few things I’ve built
          <ArrowDown size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
