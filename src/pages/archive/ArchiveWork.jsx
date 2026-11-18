import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { archiveProjects } from "../../data/archivePortfolio";
import FolioSurface from "../../components/archive/FolioSurface";

const categories = ["All work", "AI systems", "Full stack", "Interactive web"];

export default function ArchiveWork() {
  const [activeFilter, setActiveFilter] = useState("All work");
  const [activeId, setActiveId] = useState(archiveProjects[0].id);

  const filtered = useMemo(() => {
    if (activeFilter === "All work") return archiveProjects;
    return archiveProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const activeProject = useMemo(() => {
    const match = filtered.find((p) => p.id === activeId);
    return match || filtered[0] || archiveProjects[0];
  }, [filtered, activeId]);

  return (
    <section className="archive-page work-page">
      <header className="work-header">
        <div className="work-header-register">
          <span>Open Archive / Complete Index</span>
          <span>09 indexed engineering works</span>
        </div>
        <h1 className="work-title">The complete index.</h1>
        <div className="work-controls-bar">
          <div
            className="work-filter-group"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`work-filter-btn ${activeFilter === cat ? "is-active" : ""}`}
                aria-pressed={activeFilter === cat}
                onClick={() => {
                  setActiveFilter(cat);
                  const nextFiltered =
                    cat === "All work"
                      ? archiveProjects
                      : archiveProjects.filter((p) => p.category === cat);
                  if (!nextFiltered.some((p) => p.id === activeId)) {
                    setActiveId(nextFiltered[0]?.id || archiveProjects[0].id);
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="work-count" role="status" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}{" "}
            indexed
          </span>
        </div>
      </header>

      <div className="work-layout">
        <div className="work-list-pane">
          <ol className="work-list" aria-label="Archive projects list">
            {filtered.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <li
                  key={project.id}
                  className={`work-row ${isSelected ? "is-active" : ""}`}
                  onMouseEnter={() => setActiveId(project.id)}
                  onFocus={() => setActiveId(project.id)}
                >
                  <Link to={project.href} className="work-row-link">
                    <span className="work-row-index">0{project.index}</span>
                    <div className="work-row-main">
                      <strong className="work-row-title">
                        {project.title}
                      </strong>
                      <span className="work-row-role">{project.role}</span>
                    </div>
                    <span className="work-row-category">
                      {project.category}
                    </span>
                    <span className="work-row-arrow" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>

        <aside
          className="work-preview-pane"
          aria-label="Selected project preview"
        >
          <div className="work-preview-sticky">
            <div className="work-preview-meta">
              <span>Active artifact</span>
              <span>{activeProject.evidenceLabel}</span>
            </div>
            <div className="work-preview-surface">
              <FolioSurface project={activeProject} depth={false} />
            </div>
            <div className="work-preview-details">
              <div className="work-preview-title-row">
                <h2>{activeProject.title}</h2>
                <span className="work-preview-category">
                  {activeProject.category}
                </span>
              </div>
              <p className="work-preview-role">
                <strong>Role:</strong> {activeProject.role}
              </p>
              <p className="work-preview-delivery">{activeProject.delivery}</p>
              <div className="work-preview-actions">
                <Link to={activeProject.href} className="archive-button">
                  Open study 0{activeProject.index}{" "}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="archive-button archive-button-outline"
                  >
                    Live site <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
