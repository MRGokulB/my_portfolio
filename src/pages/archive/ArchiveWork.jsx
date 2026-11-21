import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { archiveProjects } from "../../data/archivePortfolio";
import { useArchive } from "../../components/archive/archiveState";
import "../../styles/handoff-pages.css";

const groups = [
  { key: "", title: "All work" },
  { key: "ai", title: "AI systems" },
  { key: "full-stack", title: "Full stack" },
  { key: "interactive", title: "Interactive web" },
];

function ProjectEntry({ project, featured, engineering }) {
  const image = project.indexImage || project.image;
  return (
    <li className={featured ? "hw-feature" : "hw-row"} data-project-entry>
      <div className="hw-card">
        <div className="hw-image" data-kind={project.category}>
          {image ? (
            <img src={image} alt={project.indexImageAlt || project.imageAlt}
              loading={featured ? "eager" : "lazy"} decoding="async" />
          ) : (
            <span className="hw-private">
              <span>Private project</span>
              <strong>{project.notes[0]}</strong>
            </span>
          )}
        </div>
        <div className="hw-summary">
          <span className="hi-label">{project.category}</span>
          <h2><Link to={project.href} className="hw-link">{project.title}</Link></h2>
          <p>{engineering ? project.notes.join(" · ") : project.intro}</p>
          {featured && <span className="hw-role">{project.role}</span>}
        </div>
        <span className="hw-arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>
      </div>
    </li>
  );
}

export default function ArchiveWork() {
  const [params, setParams] = useSearchParams();
  const group = groups.find(item => item.key === params.get("area")) || groups[0];
  const projects = group.key ? archiveProjects.filter(p => p.category === group.title) : archiveProjects;
  const { lens } = useArchive();

  function setGroup(key) {
    setParams(current => {
      const next = new URLSearchParams(current);
      if (key) next.set("area", key);
      else next.delete("area");
      return next;
    }, { replace: true });
  }

  return (
    <section className="handoff-work hi-page" aria-labelledby="hw-title">
      <div className="hw-bound">
        <header className="hw-head">
          <h1 id="hw-title">Selected <em>work.</em></h1>
          <p>Software for kitchens, classrooms and enterprise teams. Explore the people, interfaces and infrastructure behind each project.</p>
        </header>
        <div className="hw-tools">
          <div className="hw-filters" role="group" aria-label="Filter projects by category">
            {groups.map(item => <button type="button" key={item.title} aria-pressed={group === item} onClick={() => setGroup(item.key)}>{item.title}</button>)}
          </div>
          <span className="hi-label" role="status">{projects.length} {projects.length === 1 ? "study" : "studies"}</span>
        </div>
        <ol className="hw-list" aria-label="Project index">
          {projects.map((project, index) => (
            <ProjectEntry key={project.slug} project={project} featured={index < 2} engineering={lens === "engineering"} />
          ))}
        </ol>
      </div>
    </section>
  );
}
