import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Mail } from "lucide-react";
import { archiveProjects, archiveIdentity } from "../../data/archivePortfolio";
import FolioSurface from "../../components/archive/FolioSurface";
import MemoryTrace from "../../components/cinema/MemoryTrace";

export default function ArchiveStudy() {
  const { slug } = useParams();
  const [registerOpen, setRegisterOpen] = useState(
    () => matchMedia("(min-width: 769px)").matches,
  );
  useEffect(() => {
    const media = matchMedia("(min-width: 769px)");
    const update = () => setRegisterOpen(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [slug]);

  const currentIndex = archiveProjects.findIndex((p) => p.slug === slug);
  const project = currentIndex !== -1 ? archiveProjects[currentIndex] : null;

  if (!project) {
    return (
      <section className="archive-page study-page study-missing">
        <header className="study-missing-header">
          <div className="study-register-label">
            <span>Project directory</span>
            <span>Record not located</span>
          </div>
          <h1 className="study-missing-title">Project record not found.</h1>
        </header>
        <p className="study-missing-text">
          The requested project record &ldquo;{slug}&rdquo; is not part of the
          project directory.
        </p>
        <div className="study-missing-actions">
          <Link to="/works" className="archive-button">
            Return to complete index <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  }

  const nextIndex = (currentIndex + 1) % archiveProjects.length;
  const nextProject = archiveProjects[nextIndex];

  return (
    <article className="archive-page study-page cinema-inner">
      <div className="study-layout">
        <aside
          className="study-register-pane"
          aria-label="Project index register"
        >
          <details
            className="study-register-details"
            open={registerOpen}
            onToggle={(event) => setRegisterOpen(event.currentTarget.open)}
          >
            <summary className="study-register-heading">
              Browse {archiveProjects.length} projects
            </summary>
            <nav className="study-register-nav" aria-label="Projects">
              <ol className="study-register-list">
                {archiveProjects.map((p) => {
                  const isCurrent = p.slug === slug;
                  return (
                    <li key={p.id}>
                      <Link
                        to={p.href}
                        className={`study-register-link ${isCurrent ? "is-current" : ""}`}
                        aria-current={isCurrent ? "page" : undefined}
                      >
                        <span className="study-register-num">0{p.index}</span>
                        <span className="study-register-name">{p.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </details>
        </aside>

        <div className="study-content-pane">
          <header className="study-header">
            <div className="study-header-meta">
              <span>
                Case study / 0{project.index} of 0{archiveProjects.length}
              </span>
              <span className="study-header-cat">{project.category}</span>
            </div>
            <div className="cinema-study-lead">
              <h1 className="study-title">{project.title}</h1>
              <p>{project.intro}</p>
            </div>
            <div className="study-summary">
              <p className="study-role-line">
                <strong>Role:</strong> {project.role}
              </p>
            </div>
            <div className="study-actions-bar">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="archive-button"
                >
                  Live site <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="archive-button archive-button-outline"
                >
                  Source repository{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {!project.liveUrl && !project.sourceUrl && (
                <a
                  href={`mailto:${archiveIdentity.email}?subject=${encodeURIComponent(
                    "Technical inquiry: " + project.title,
                  )}`}
                  className="archive-button archive-button-outline"
                >
                  Discuss architecture <Mail size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </header>

          <figure
            className="study-artifact-section"
            aria-label="Project artifact"
          >
            <div className="study-artifact-frame" data-study-image>
              <span className="cinema-gate-label" aria-hidden="true">GB : 0{project.index}<i /> PROJECT PLATE</span>
              <FolioSurface project={project} depth={slug === "enclavia"} priority />
            </div>
            <figcaption className="study-evidence-bar">
              <span className="study-evidence-label">
                Evidence / {project.evidenceLabel}
              </span>
              <p className="study-evidence-note">{project.captureNote}{project.artifactUrl && (
                <> <a href={project.artifactUrl} target="_blank" rel="noreferrer">{project.artifactLinkLabel} ↗</a></>
              )}{project.artifactUrl && project.image && (
                <> · <a href={project.image} target="_blank" rel="noreferrer">Full-size capture ↗</a></>
              )}</p>
            </figcaption>
          </figure>

          {slug === "javascript-universe" && <MemoryTrace />}

          <div className="study-body-flow">
            <section
              className="study-flow-section"
              aria-labelledby="study-problem-heading"
            >
              <h2 id="study-problem-heading">The brief</h2>
              <p className="study-flow-text">{project.problem}</p>
            </section>

            <section
              className="study-flow-section"
              aria-labelledby="study-contrib-heading"
            >
              <h2 id="study-contrib-heading">What I built</h2>
              <ul className="study-bullet-list">
                {project.contribution.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section
              className="study-flow-section"
              aria-labelledby="study-choices-heading"
            >
              <h2 id="study-choices-heading">
                Decisions that mattered
              </h2>
              <ul className="study-bullet-list">
                {project.decisions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section
              className="study-flow-section"
              aria-labelledby="study-stack-heading"
            >
              <h2 id="study-stack-heading">Built with</h2>
              <ul className="study-tech-tags" aria-label="Technologies used">
                {project.technologies.map((tech) => (
                  <li key={tech} className="study-tech-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <footer className="study-footer-nav">
            <div className="study-next-card">
              <span className="study-next-label">Next frame</span>
              <Link to={nextProject.href} className="study-next-link">
                <div className="study-next-info">
                  <span className="study-next-meta">
                    0{nextProject.index} / {nextProject.category}
                  </span>
                  <strong className="study-next-title">
                    {nextProject.title}
                  </strong>
                  <span className="study-next-role">{nextProject.role}</span>
                </div>
                <div className="study-next-arrow" aria-hidden="true">
                  <ArrowRight size={28} />
                </div>
              </Link>
            </div>

            <div className="study-discuss-card">
              <span>Direct engineering discussion</span>
              <p>
                Questions regarding the implementation choices, cloud setup, or
                data models?
              </p>
              <a
                href={`mailto:${archiveIdentity.email}?subject=${encodeURIComponent(
                  "Discussion on " + project.title,
                )}`}
                className="archive-button"
              >
                Reach out by email <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </footer>
        </div>
      </div>
    </article>
  );
}
