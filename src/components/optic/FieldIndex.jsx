import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { archiveIdentity, archiveProjects } from '../../data/archivePortfolio';
import '../../styles/field-index.css';

const projects = [
  {
    slug: 'enclavia', marker: 'Enterprise software', location: 'Web delivery',
    image: `${import.meta.env.BASE_URL}assets/cinema/enclavia-showcase.webp`,
    account: 'I built React interfaces and prerendered the public pages, then packaged the frontend for delivery on Cloud Run.',
    caption: 'The public Intelligence OS overview introduces the product by sector.',
    heading: 'From interface to Cloud Run.',
    steps: [
      ['Render', 'Public page content is generated at build time.'],
      ['Package', 'Nginx and the frontend assets ship in one container, with Brotli compression.'],
      ['Deploy', 'Cloud Build automates delivery to Google Cloud Run.'],
    ],
    note: 'Delivery sequence, reconstructed from the build notes.',
  },
  {
    slug: 'mane-mess', marker: 'Service software', location: 'Nanded, Maharashtra',
    account: 'I built the customer portal and admin tools for a local tiffin service, connecting meal subscriptions with daily QR attendance.',
    caption: 'The Royal Thali leads customers to the menu and meal plans.',
    heading: 'One service, two viewpoints.',
    steps: [
      ['Customer', 'Browse the menu and manage a meal subscription through the portal.'],
      ['At the counter', 'A QR scan records daily tiffin attendance.'],
      ['Administrator', 'Manage menus, track orders and oversee customer accounts.'],
    ],
    note: 'Operating roles, illustrated from the project record. The private dashboard is not pictured.',
  },
].map((entry) => ({ ...entry, project: archiveProjects.find((item) => item.slug === entry.slug) }));

function ProjectSpread({ entry, index }) {
  const [notes, setNotes] = useState(false);
  const { project } = entry;
  const id = `fi-${entry.slug}`;
  return <article className={`fi-project fi-${entry.slug}`} aria-labelledby={`${id}-title`}>
    <header className="fi-project-copy">
      <div className="fi-project-rubric"><span>Plate 0{index + 1}</span><i aria-hidden="true"/> {entry.marker}</div>
      <h3 id={`${id}-title`}>{project.title}</h3>
      <p className="fi-location">{entry.location}</p>
      <p className="fi-account">{entry.account}</p>
      <Link to={project.href} className="fi-study-link">Read the {project.title} study <ArrowUpRight size={17} aria-hidden="true"/></Link>
    </header>
    <div className="fi-exhibit">
      <div className="fi-controls" role="group" aria-label={`${project.title} exhibit view`}>
        <button type="button" aria-pressed={!notes} aria-controls={id} onClick={()=>setNotes(false)}>Public screen</button>
        <button type="button" aria-pressed={notes} aria-controls={id} onClick={()=>setNotes(true)}>Build notes</button>
      </div>
      <figure id={id}>
        <div className="fi-stage" data-view={notes ? 'notes' : 'screen'}>
          {notes ? <div className="fi-path"><span className="fi-drawing-label">Technical drawing / 0{index+1}b</span><h4>{entry.heading}</h4>
            <ol>{entry.steps.map(([title,detail],i)=><li key={title}><span aria-hidden="true">0{i+1}</span><div><strong>{title}</strong><p>{detail}</p></div></li>)}</ol>
          </div> : <img src={entry.image || project.image} alt={project.imageAlt} loading="lazy" decoding="async" width={index === 0 ? 1440 : 1280} height="900"/>}
        </div>
        <figcaption><span>Fig. 0{index + 1}{notes?'b':'a'}</span> {notes ? entry.note : entry.caption}</figcaption>
      </figure>
    </div>
  </article>;
}

export default function FieldIndex({children}) {
  return <>
    <section id="production-work" tabIndex="-1" className="fi fi-production" aria-labelledby="fi-production-title">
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
    {children}
    <section className="fi fi-correspondence" aria-labelledby="fi-contact-title">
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
  </>;
}
