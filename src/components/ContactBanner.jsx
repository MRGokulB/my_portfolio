import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function ContactBanner() {
  const banner = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: banner, offset: ['start end', 'end end'] });
  const width = useTransform(scrollYProgress, [0, 0.85], [0.82, 1]);
  const rise = useTransform(scrollYProgress, [0, 0.85], ['50%', '0%']);

  return (
    <section className="contact-banner" ref={banner}>
      <motion.div
        className="contact-curtain"
        aria-hidden="true"
        style={reduced ? undefined : { scaleX: width }}
      />
      <div className="container">
        <motion.h2 style={reduced ? undefined : { y: rise }}>
          Get in <span className="title-line">touch.</span>
        </motion.h2>
        <div className="contact-banner-content">
          <p>I’m open to full stack and AI work. Let’s talk about what you’re building.</p>
          <Link
            to="/contact"
            className="button button-primary"
            aria-label="Let’s talk about your project"
          >
            Let’s talk
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <a className="text-link" href={`mailto:${portfolioData.personal.email}`}>
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
