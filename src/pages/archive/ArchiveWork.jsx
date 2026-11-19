import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { archiveProjects } from "../../data/archivePortfolio";
import { useArchive } from "../../components/archive/archiveState";
import "../../styles/field-register.css";

const groups = [
  { key: "", title: "All work" },
  { key: "ai", title: "AI systems" },
  { key: "full-stack", title: "Full stack" },
  { key: "interactive", title: "Interactive web" },
];
const number = value => String(value).padStart(2, "0");

function RegisterEntry({ project, lead, engineering }) {
  const image = project.indexImage || project.image;
  return <li className={lead ? "fw-lead" : "fw-entry"}>
    <Link to={project.href} aria-labelledby={`fw-title-${project.id}`}>
      <div className="fw-plate">
        {image
          ? <img src={image} alt={project.indexImageAlt || project.imageAlt} loading={lead ? "eager" : "lazy"} decoding="async"/>
          : <div className="fw-note"><span>From the build notes</span><strong>{project.notes[0]}</strong></div>}
      </div>
      <div className="fw-record">
        <div className="fw-meta"><span>Study {number(project.index)}</span><i aria-hidden="true"/> {project.category}</div>
        <h2 id={`fw-title-${project.id}`}>{project.title}</h2>
        <p className="fw-deck">{engineering ? project.contribution[0] : project.intro}</p>
        <div className="fw-detail"><span>{engineering ? "Inside the build" : "My work"}</span><p>{engineering ? project.notes.join(" · ") : project.contribution[0]}</p></div>
        <div className="fw-evidence">{project.evidenceLabel}</div>
        <span className="fw-read">Read study <ArrowRight size={16} aria-hidden="true"/></span>
      </div>
      <ArrowUpRight className="fw-row-arrow" size={22} aria-hidden="true"/>
    </Link>
  </li>;
}

export default function ArchiveWork() {
  const [params, setParams] = useSearchParams();
  const group = groups.find(item => item.key === params.get("area")) || groups[0];
  const projects = group.key ? archiveProjects.filter(p => p.category === group.title) : archiveProjects;
  const { lens } = useArchive();
  const engineering = lens === "engineering";
  const setGroup = key => setParams(current => {
    const next = new URLSearchParams(current);
    if (key) next.set("area", key);
    else next.delete("area");
    return next;
  }, { replace: true });

  return <section className="fw" aria-labelledby="fw-title">
    <header className="fw-heading">
      <div className="fw-registerline"><span>Engineering field notes</span><span>Work index</span></div>
      <div className="fw-heading-row">
        <h1 id="fw-title">Project <em>index.</em></h1>
        <p>Production systems, teaching tools, and the decisions behind them. Each study shows what I built and what you can inspect.</p>
      </div>
    </header>
    <div className="fw-tools">
      <div className="fw-filters" role="group" aria-label="Filter projects by category">
        {groups.map(item => <button type="button" key={item.key} aria-pressed={group === item} onClick={() => setGroup(item.key)}>{item.title}</button>)}
      </div>
      <p className="fw-count" role="status">{projects.length} {projects.length === 1 ? "study" : "studies"}</p>
    </div>
    <ol className="fw-list" aria-label="Project index">
      {projects.map((project, i) => <RegisterEntry key={project.id} project={project} lead={i === 0} engineering={engineering}/>)}
    </ol>
  </section>;
}
