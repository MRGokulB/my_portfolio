import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { archiveIdentity, archiveProjects } from '../../data/archivePortfolio';
import '../../styles/field-index.css';

const projects = [
  {
    slug: 'enclavia',
    marker: 'Enterprise software',
    image: `${import.meta.env.BASE_URL}assets/cinema/enclavia-showcase.webp`,
    readout: 'Public product overview',
    account: 'I built React interfaces and prerendered the public pages, then packaged the frontend for delivery on Cloud Run.',
  },
  {
    slug: 'mane-mess',
    marker: 'Service software',
    readout: 'Customer site · Nanded',
    account: 'I built the customer portal and admin tools for a local tiffin service, connecting meal subscriptions with daily QR attendance.',
  },
].map((entry) => ({ ...entry, project: archiveProjects.find((item) => item.slug === entry.slug) }));

function ProjectSpread({ entry, index }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 50%'] });
  const offset = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const { project } = entry;

  return <article ref={ref} className="fi-project">
    <Link to={project.href} className="fi-project-link">
      <div className="fi-project-rubric"><span>0{index + 1}</span><span>{entry.marker}</span></div>
      <motion.figure className="fi-project-figure" style={reduce ? undefined : { y: offset }}>
        <img src={entry.image || project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
        <figcaption>{entry.readout}</figcaption>
      </motion.figure>
      <div className="fi-project-title"><h3>{project.title}</h3><ArrowUpRight size={24} aria-hidden="true" /></div>
    </Link>
    <p>{entry.account}</p>
  </article>;
}

export default function FieldIndex() {
  return <div className="fi">
    <section className="fi-production" aria-labelledby="fi-production-title">
      <div className="fi-page-width">
        <div className="fi-intro">
          <div><span className="fi-rubric">Selected production work</span><h2 id="fi-production-title">Built for <em>daily use.</em></h2></div>
          <p>Two settings for my full-stack work: an enterprise AI platform and a meal service in my hometown.</p>
        </div>
        <div className="fi-projects">
          {projects.map((entry, index) => <ProjectSpread key={entry.slug} entry={entry} index={index} />)}
        </div>
        <div className="fi-register"><Link to="/works">All {archiveProjects.length} projects <ArrowRight size={18} aria-hidden="true" /></Link></div>
      </div>
    </section>
    <section className="fi-correspondence" aria-labelledby="fi-contact-title">
      <div className="fi-page-width fi-contact-grid">
        <div className="fi-colophon"><span className="fi-rubric">Correspondence</span><span>Gangaprasad Boddawar<br/>Nanded, Maharashtra</span></div>
        <div className="fi-signoff"><h2 id="fi-contact-title">Have a role <em>in mind?</em></h2>
          <a className="fi-address" href={`mailto:${archiveIdentity.email}`}>{archiveIdentity.email}<ArrowUpRight size={21} aria-hidden="true" /></a>
        </div>
        <div className="fi-references">
          <Link to="/about">Profile &amp; experience <ArrowUpRight size={16} aria-hidden="true"/></Link>
          <a href={archiveIdentity.resume} target="_blank" rel="noreferrer">Read my résumé <ArrowUpRight size={16} aria-hidden="true"/></a>
          <Link to="/contact">Contact details <ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
      </div>
    </section>
  </div>;
}
