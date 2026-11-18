import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { archiveIdentity, archiveProjects } from '../../data/archivePortfolio';
import '../../styles/cinema-cover.css';

const learningStudy = archiveProjects.find((project) => project.slug === 'javascript-universe');
const [firstName, lastName] = archiveIdentity.name.split(' ');
const printPath = `${import.meta.env.BASE_URL}assets/cinema/`;
const portraitSet = [448, 672, 896].map((width) => `${printPath}portrait-${width}.webp ${width}w`).join(', ');

function PortraitPrint({ progress, reduced }) {
  const portraitScale = useTransform(progress, [0, 1], [1, 1.09]);
  const insetTravel = useTransform(progress, [0, 1], [0, -32]);
  const insetTilt = useTransform(progress, [0, 1], [-5, -1]);

  return (
    <div className="cs-cover__art">
      <figure className="cs-cover__negative">
        <div className="cs-cover__film-edge" aria-hidden="true">
          <span>GB — PORTRAIT</span><i /><span>01A</span>
        </div>
        <div className="cs-cover__exposure">
          <motion.img
            className="cs-cover__portrait"
            src={`${printPath}portrait-672.webp`}
            srcSet={portraitSet}
            sizes="(max-width: 700px) min(64vw, 322px), (max-width: 1499px) 32vw, 462px"
            alt="Gangaprasad Boddawar in a dark blazer"
            width="896" height="1200" fetchPriority="high" decoding="async"
            style={reduced ? undefined : { scale: portraitScale }}
          />
          <span className="cs-cover__exposure-legend" aria-hidden="true">G.B. / 01</span>
        </div>
        <figcaption className="cs-cover__film-caption"><span>Fig. 01</span> The author <span aria-hidden="true">▸</span></figcaption>
      </figure>
      <motion.div className="cs-cover__proof" style={reduced ? { rotate: -5 } : { y: insetTravel, rotate: insetTilt }}>
        <Link to={learningStudy.href} aria-label="Read the JavaScript Universe case study">
          <div className="cs-cover__proof-meta"><span>WORK PRINT</span><span>{String(learningStudy.index).padStart(2, '0')} / {String(archiveProjects.length).padStart(2, '0')}</span></div>
          <div className="cs-cover__proof-image">
            <img src={`${printPath}js-light-proof.webp`} alt="" width="640" height="360" decoding="async" />
          </div>
          <span className="cs-cover__proof-title">JavaScript Universe <ArrowUpRight aria-hidden="true" size={15} /></span>
        </Link>
      </motion.div>
    </div>
  );
}

export default function Cover() {
  const section = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });

  return (
    <section className="cs-cover" ref={section} aria-labelledby="cs-cover-title">
      <div className="cs-cover__inner">
        <div className="cs-cover__copy">
          <p className="cs-cover__edition"><i aria-hidden="true" /> The contact sheet <span>/</span> Portfolio</p>
          <h1 id="cs-cover-title" className="cs-cover__name">
            <span>{firstName}</span>{' '}
            <em>{lastName}<b aria-hidden="true">.</b></em>
          </h1>
          <div className="cs-cover__statement">
            <p className="cs-cover__role">{archiveIdentity.role}</p>
            <p className="cs-cover__body">I build interfaces that explain what’s happening underneath. In JavaScript Universe, you can step through a line of code and watch two names point to the same object.</p>
          </div>
          <div className="cs-cover__actions">
            <button type="button" className="cs-cover__work" onClick={() => {
              const heading = document.getElementById('cr-table-title');
              heading?.focus({ preventScroll: true });
              heading?.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' });
            }}>See selected work <ArrowRight size={19} aria-hidden="true" /></button>
            <a href={archiveIdentity.resume} target="_blank" rel="noreferrer" className="cs-cover__resume" aria-label="Read my résumé (PDF, opens in a new tab)">Résumé <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <PortraitPrint progress={scrollYProgress} reduced={reduced} />
      </div>
      <div className="cs-cover__baseline">
        <span><i aria-hidden="true" /> Nanded, India</span>
        <span className="cs-cover__rule" aria-hidden="true" />
        <span>Portrait <b>/</b> Selected works</span>
      </div>
    </section>
  );
}
