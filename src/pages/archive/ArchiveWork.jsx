import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import "../../styles/archive-index.css";
import { archiveProjects } from "../../data/archivePortfolio";
import FolioSurface from "../../components/archive/FolioSurface";
import { useArchive } from "../../components/archive/archiveState";

const categories = ["All work", "AI systems", "Full stack", "Interactive web"];

export default function ArchiveWork() {
  const [activeFilter, setActiveFilter] = useState("All work");
  const [activeId, setActiveId] = useState(archiveProjects[0].id);
  const [viewMode, setViewMode] = useState("sheet");
  const { lens } = useArchive();
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1101px)");
    const showDesktopIndex = ({ matches }) => {
      if (matches) setViewMode((current) => current === "preview" ? "list" : current);
    };
    wide.addEventListener("change", showDesktopIndex);
    return () => wide.removeEventListener("change", showDesktopIndex);
  }, []);

  const filtered = useMemo(() => {
    if (activeFilter === "All work") return archiveProjects;
    return archiveProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const activeProject = useMemo(() => {
    const match = filtered.find((p) => p.id === activeId);
    return match || filtered[0] || archiveProjects[0];
  }, [filtered, activeId]);

  return (
    <section className="archive-page work-page cinema-inner optic-page optic-work">
      <header className="work-header">
        <div className="work-header-register">
          <span>Work / Index</span>
          <span>Independent &amp; production work</span>
        </div>
        <div className="cinema-inner-head">
          <h1 className="work-title">Project register<span className="optic-period">.</span></h1>
          <p>Nine systems, from interactive lessons to production software. Select a project to see the interface, the decisions, and my part in the build.</p>
        </div>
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
          <div
            className="work-view-selector"
            role="group"
            aria-label="Index view mode"
          >
            <button
              type="button"
              className={`work-view-btn ${viewMode === "sheet" ? "is-active" : ""}`}
              aria-pressed={viewMode === "sheet"}
              onClick={() => setViewMode("sheet")}
            >
              Register
            </button>
            <button
              type="button"
              className={`work-view-btn ${viewMode === "list" ? "is-active" : ""}`}
              aria-pressed={viewMode === "list"}
              onClick={() => setViewMode("list")}
            >
              List
            </button>
            <button
              type="button"
              className={`work-view-btn ${viewMode === "preview" ? "is-active" : ""}`}
              aria-pressed={viewMode === "preview"}
              onClick={() => setViewMode("preview")}
            >
              Preview
            </button>
          </div>
          <span className="work-count" role="status" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}{" "}
            indexed
          </span>
        </div>
      </header>

      {viewMode === "sheet" ? (
        <ol className="optic-register" aria-label="Project register">
          {filtered.map((project, position) => (
            <li key={project.id}>
              <Link to={project.href} className="cinema-print optic-entry">
                <span className="optic-entry-no" aria-hidden="true">{String(project.index).padStart(2, "0")}</span>
                <div className="cinema-print-image" data-private={!project.image}>
                  {lens === "engineering" ? (
                    <div className="cinema-print-notes">
                      <span>Inside the build</span>
                      <strong>{project.notes[0]}</strong>
                      <p>{project.notes.slice(1).join(" / ")}</p>
                    </div>
                  ) : project.image ? (
                    <img src={project.indexImage || project.image} alt={project.indexImageAlt || project.imageAlt} loading={position < 2 ? "eager" : "lazy"} />
                  ) : (
                    <div className="cinema-print-notes">
                      <span>Private project notes</span>
                      <strong>{project.coverTitle}</strong>
                    </div>
                  )}
                </div>
                <div className="cinema-print-caption">
                  <span>{project.category}</span><h2>{project.title}</h2>
                  <p>{project.intro}</p>
                </div>
                <ArrowUpRight className="optic-entry-arrow" size={23} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      ) : (
      <div className={`work-layout work-mode-${viewMode}`}>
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
            <div className="work-preview-select-wrap">
              <label
                htmlFor="work-project-select"
                className="work-preview-select-label"
              >
                Choose a project
              </label>
              <select
                id="work-project-select"
                className="work-preview-select"
                value={activeProject.id}
                onChange={(e) => {
                  const match = filtered.find(
                    (p) => String(p.id) === e.target.value,
                  );
                  if (match) {
                    setActiveId(match.id);
                  }
                }}
              >
                {filtered.map((project) => (
                  <option key={project.id} value={project.id}>
                    0{project.index} · {project.title}
                  </option>
                ))}
              </select>
            </div>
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
      )}
    </section>
  );
}
