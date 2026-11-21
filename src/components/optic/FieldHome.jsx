import { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Layers2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { archiveIdentity, archiveProjects } from '../../data/archivePortfolio';
import HandoffTrace from './HandoffTrace';
import { handoffSteps } from '../../data/handoffSteps';

const assets = import.meta.env.BASE_URL + 'assets/';
const selected = [
  { slug: 'enclavia', name: 'Enclavia.ai', kind: 'Cloud delivery', title: 'From build to browser.', description: 'I prerendered the public React pages and packaged them with Nginx for delivery on Google Cloud Run.', image: 'enclavia-showcase.webp', caption: 'Enclavia.ai · Public product overview' },
  { slug: 'dsa-universe', name: 'DSA Universe', kind: 'Interactive learning', title: 'Which branch next?', description: 'I built step-by-step visualizations of data structures. Try a tree search and see which comparison changes the path.', image: 'dsa-light-detail.webp', caption: 'DSA Universe · Binary search tree lesson' },
];

function Cover({ onTrace }) {
  const [mapped, setMapped] = useState(false);
  return <section className="ho-cover" aria-labelledby="handoff-headline">
    <div className="ho-cover-grid">
      <div className="ho-cover-copy">
        <div className="ho-overline ho-cover-kicker"><span className="ho-rule" /> Handoffs <span>/</span> Selected work</div>
        <h1 id="handoff-headline">Behind the <em>lunch run.</em></h1>
        <p className="ho-cover-lede">I’m Gangaprasad Boddawar, a full-stack and AI engineer. For Mane Mess in Pune, I built the software behind a daily ritual: picking up lunch.</p>
        <div className="ho-cover-actions">
          <button type="button" className="ho-primary" onClick={() => onTrace(0)}>Trace the handoff <ArrowDown size={17} aria-hidden="true" /></button>
          <Link className="ho-link" to="/works">All projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="ho-cover-credit"><span>Mane Mess</span><span>Karvenagar, Pune</span></div>
      </div>
      <figure className="ho-object">
        <div className="ho-object-window" data-mapped={mapped}>
          <img src={assets + 'handoff/carrier.webp'} srcSet={assets + 'handoff/carrier-small.webp 640w, ' + assets + 'handoff/carrier.webp 1080w'}
            sizes="(max-width: 720px) 94vw, (max-width: 1550px) 45vw, 630px" width="1080" height="1350"
            fetchPriority="high" alt="A three-tier steel tiffin casts its handle’s shadow across a terracotta surface."
            />
          <button type="button" className="ho-map-toggle" aria-expanded={mapped} aria-controls="carrier-map"
            onClick={() => setMapped(value => !value)}>
            {mapped ? <X size={15} aria-hidden="true" /> : <Layers2 size={15} aria-hidden="true" />}
            {mapped ? 'Hide workflow' : 'Show workflow'}
          </button>
          <div id="carrier-map" className="ho-map" hidden={!mapped}>
            {handoffSteps.map((step, index) =>
              <button type="button" key={step.id} className={'ho-pin ho-pin-' + step.id}
                aria-label={'Open ' + step.label.toLowerCase() + ' chapter'} onClick={() => onTrace(index)}>
                {step.label} <ArrowDown size={13} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <figcaption><span><i aria-hidden="true"/> Steel tiffin carrier</span><span>Editorial illustration</span></figcaption>
      </figure>
    </div>
  </section>;
}

function MoreProjects() {
  return <section className="ho-work" aria-labelledby="handoff-work-heading">
    <div className="ho-bound">
      <header className="ho-section-head"><div><p className="ho-overline">Selected projects</p><h2 id="handoff-work-heading">Other <em>handoffs.</em></h2></div>
        <Link className="ho-link" to="/works">All {archiveProjects.length} projects <ArrowRight size={16} aria-hidden="true" /></Link>
      </header>
      <div className="ho-project-grid">{selected.map(project => (
        <article className={'ho-project ho-project-' + project.slug} key={project.slug}>
          <Link className="ho-project-art" to={'/works/' + project.slug} aria-label={'Open the ' + project.name + ' case study'}>
            <div className="ho-print"><img src={assets + 'cinema/' + project.image} alt={project.caption} loading="lazy" decoding="async" width="1440" height="900" /></div>
            <span className="ho-project-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span>
          </Link>
          <div className="ho-project-credit"><span>{project.name}</span><span>{project.kind}</span></div>
          <h3><Link to={'/works/' + project.slug}>{project.title}</Link></h3><p>{project.description}</p>
        </article>
      ))}</div>
    </div>
  </section>;
}

function Author() {
  return <section className="ho-author" aria-labelledby="handoff-author-heading">
    <div className="ho-author-grid ho-bound">
      <div className="ho-author-photo"><img src={assets + 'cinema/portrait-448.webp'} width="448" height="600" alt="Gangaprasad Boddawar" loading="lazy" decoding="async" /></div>
      <div className="ho-author-copy"><p className="ho-overline">The engineer / Nanded, India</p>
        <h2 id="handoff-author-heading">Gangaprasad <em>Boddawar.</em></h2>
        <p>I work across interfaces, backend services and cloud deployment. If your team needs someone to own the space between them, I’d like to hear about the role.</p>
        <div className="ho-author-actions">
          <Link className="ho-primary" to="/contact">Get in touch <ArrowUpRight aria-hidden="true" size={16} /></Link>
          <Link className="ho-link" to="/about">Profile &amp; experience <ArrowRight size={16} aria-hidden="true" /></Link>
          <a className="ho-link" href={archiveIdentity.resume} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>;
}

export default function FieldHome() {
  const trace = useRef(null);
  const [chapter, setChapter] = useState(0);
  const reduced = useReducedMotion();
  function openTrace(index) {
    setChapter(index);
    trace.current?.focus({ preventScroll: true });
    trace.current?.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' });
  }
  return <div className="ho-home"><div className="ho-opening"><Cover onTrace={openTrace} /><HandoffTrace ref={trace} active={chapter} onSelect={setChapter} /></div><MoreProjects /><Author /></div>;
}
