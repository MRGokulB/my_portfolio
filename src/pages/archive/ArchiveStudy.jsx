import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { archiveIdentity, archiveProjects } from "../../data/archivePortfolio";
import FolioSurface from "../../components/archive/FolioSurface";
import MemoryTrace from "../../components/cinema/MemoryTrace";
import "../../styles/field-case.css";

const number = value => String(value).padStart(2, "0");

function External({ href, children }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true" /></a>;
}

function ProjectFigure({ project }) {
  return (
    <figure className="fc-figure">
      <div className="fc-frame" data-study-image>
        <FolioSurface key={project.slug} project={project} depth={project.slug === "enclavia"} priority />
      </div>
      <figcaption>
        <span className="fc-label">Fig. 01 / {project.evidenceLabel}</span>
        <p>{project.captureNote}</p>
        <div className="fc-links">
          {project.artifactUrl && project.artifactUrl !== project.liveUrl &&
            <External href={project.artifactUrl}>{project.artifactLinkLabel}</External>}
          {project.image && <External href={project.image}>View full-size image</External>}
        </div>
      </figcaption>
    </figure>
  );
}

export default function ArchiveStudy() {
  const { slug } = useParams();
  const index = archiveProjects.findIndex(project => project.slug === slug);
  const project = archiveProjects[index];
  if (!project) {
    return (
      <section className="fc fc-missing">
        <p className="fc-label">Project index</p><h1>Project not found.</h1>
        <p>No project in this portfolio uses the address “{slug}”.</p>
        <Link className="fc-back" to="/works"><ArrowLeft size={16} aria-hidden="true" />All projects</Link>
      </section>
    );
  }
  const next = archiveProjects[(index + 1) % archiveProjects.length];
  const email = `mailto:${archiveIdentity.email}?subject=${encodeURIComponent("About " + project.title)}`;

  return (
    <article className="fc">
      <div className="fc-inner">
        <div className="fc-mast">
          <Link className="fc-back" to="/works"><ArrowLeft size={16} aria-hidden="true" />All projects</Link>
          <span className="fc-label">Field notes / {number(project.index)} of {number(archiveProjects.length)}</span>
        </div>
        <div className="fc-opening">
          <header>
            <p className="fc-label fc-category">{project.category}</p>
            <h1>{project.title}</h1>
            <p className="fc-deck">{project.intro}</p>
            <dl className="fc-role"><dt className="fc-label">My role</dt><dd>{project.role}</dd></dl>
            <div className="fc-links fc-opening-links">
              {project.liveUrl && <External href={project.liveUrl}>Live site</External>}
              {project.sourceUrl && <External href={project.sourceUrl}>Source repository</External>}
              {!project.liveUrl && !project.sourceUrl && <a href={email}>Ask about this work <ArrowUpRight size={16} aria-hidden="true" /></a>}
            </div>
          </header>
          <ProjectFigure project={project} />
        </div>

        <div className="fc-notes">
          <section className="fc-brief">
            <h2 className="fc-label">The brief</h2><p>{project.problem}</p>
          </section>
          <section className="fc-contributions">
            <h2>What I built</h2>
            <ol>{project.contribution.map((line, position) => <li key={line}><span aria-hidden="true">{number(position + 1)}</span>{line}</li>)}</ol>
          </section>
        </div>
        {slug === "javascript-universe" && <MemoryTrace />}
        <div className="fc-notes fc-technical">
          <section className="fc-tools">
            <h2 className="fc-label">The toolkit</h2>
            <ul>{project.technologies.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="fc-decisions">
            <h2>Engineering decisions</h2>
            <ul>{project.decisions.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>
        <footer className="fc-end">
          <div><span className="fc-label">Next field note / {number(next.index)}</span><Link className="fc-next" to={next.href}>{next.title}<ArrowRight aria-hidden="true" /></Link></div>
          <a className="fc-discuss" href={email}>Discuss this project <ArrowUpRight size={17} aria-hidden="true" /></a>
        </footer>
      </div>
    </article>
  );
}
