import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Layers,
  Cpu,
  ShieldCheck,
  Database,
  FileText,
} from 'lucide-react';
import PathSculpture from './PathSculpture';
import {
  signalIdentity,
  traceStages,
  signalProjects,
  signalCareer,
} from '../../data/signalPortfolio';

export default function SignalHome() {
  const [activeStage, setActiveStage] = useState(0);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(1);
  const reduced = useReducedMotion();
  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });
  const imageTravel = useTransform(scrollYProgress, [0, 1], [12, -12]);

  const currentStage = traceStages[activeStage] || traceStages[0];
  const activeProject =
    signalProjects[selectedProjectIndex] || signalProjects[0];

  return (
    <div ref={pageRef} className="signal-home">
      <motion.div
        className="signal-reading-progress"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />
      <section
        className="signal-hero container"
        aria-label="Introduction and system trace"
      >
        <div className="signal-hero-header">
          <div className="signal-badge-row">
            <span className="signal-pill">{signalIdentity.role}</span>
            <span className="signal-hero-place">
              Nanded, India · Working across the web
            </span>
          </div>
          <motion.h1
            className="signal-hero-title"
            initial={{ y: reduced ? 0 : 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {signalIdentity.statement}
          </motion.h1>
          <p className="signal-hero-description">
            {signalIdentity.description}
          </p>
          <div className="signal-hero-actions">
            <a
              href="#/works"
              className="signal-button signal-button-primary"
              onClick={(event) => {
                if (
                  event.ctrlKey ||
                  event.metaKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                document.getElementById('editorial-index')?.scrollIntoView({
                  behavior: reduced ? 'instant' : 'smooth',
                });
              }}
            >
              View work
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a
              href={signalIdentity.resume}
              target="_blank"
              rel="noreferrer"
              className="signal-button signal-button-outline"
            >
              Read résumé
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="signal-hero-sculpture-card">
          <div className="signal-sculpture-frame">
            <div className="signal-sculpture-meta">
              <span className="signal-meta-label">Proposal Capture</span>
              <span className="signal-meta-note">
                An illustrative system study
              </span>
            </div>
            <PathSculpture
              activeStage={activeStage}
              onStageChange={setActiveStage}
            />
          </div>

          <div className="signal-stage-explainer" aria-live="polite">
            <div className="signal-stage-indicator">
              <span className="signal-stage-index">
                Stage {activeStage + 1} of {traceStages.length}
              </span>
              <span className="signal-stage-tag">{currentStage.tool}</span>
            </div>
            <h2 className="signal-stage-title">{currentStage.title}</h2>
            <p className="signal-stage-text">{currentStage.text}</p>
            <div className="signal-stage-footer">
              <div className="signal-stage-artifact">
                <span className="signal-artifact-label">Stage artifact</span>
                <span className="signal-artifact-name">
                  {currentStage.artifact}
                </span>
              </div>
              <Link to="/works/proposal-capture" className="signal-text-link">
                Explore the project
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="editorial-index"
        className="signal-showcase container"
        aria-labelledby="showcase-heading"
      >
        <div className="signal-section-head">
          <div>
            <span className="signal-eyebrow">Selected work</span>
            <h2 id="showcase-heading" className="signal-heading">
              Different projects.
              <br />
              Connected thinking.
            </h2>
          </div>
          <p className="signal-section-lead">
            AI platforms, visual learning and everyday services. Pick a project
            to look closer.
          </p>
        </div>

        <div className="signal-showcase-grid">
          <div
            className="signal-project-list"
            role="group"
            aria-label="Choose a featured project"
          >
            {signalProjects.map((project, index) => {
              const isSelected = selectedProjectIndex === index;
              return (
                <button
                  key={project.slug}
                  type="button"
                  aria-pressed={isSelected}
                  aria-controls="selected-project-panel"
                  id={`project-tab-${index}`}
                  className={`signal-project-row${isSelected ? ' is-selected' : ''}`}
                  onClick={() => setSelectedProjectIndex(index)}
                  onFocus={() => setSelectedProjectIndex(index)}
                >
                  <span className="signal-row-num">0{index + 1}</span>
                  <div className="signal-row-body">
                    <span className="signal-row-title">{project.title}</span>
                    <span className="signal-row-role">{project.role}</span>
                  </div>
                  <span className="signal-row-category">
                    {project.category}
                  </span>
                  <ChevronRight
                    size={18}
                    className="signal-row-arrow"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div
            className="signal-project-preview"
            id="selected-project-panel"
            role="region"
            aria-labelledby={`project-tab-${selectedProjectIndex}`}
          >
            <div className="signal-preview-image-wrap">
              <motion.img
                key={activeProject.slug}
                initial={{
                  opacity: reduced ? 1 : 0.6,
                  scale: reduced ? 1 : 1.025,
                }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                src={activeProject.image}
                alt={activeProject.imageAlt}
                className="signal-preview-image"
                loading="lazy"
              />
              <span className="signal-preview-evidence">
                {activeProject.evidenceLabel}
              </span>
            </div>
            <div className="signal-preview-content">
              <div className="signal-preview-tags">
                {activeProject.technologies?.slice(0, 4).map((tech) => (
                  <span key={tech} className="signal-pill-sm">
                    {tech}
                  </span>
                ))}
              </div>
              <h3 className="signal-preview-title">{activeProject.title}</h3>
              <p className="signal-preview-intro">{activeProject.intro}</p>
              <div className="signal-preview-actions">
                <Link
                  to={activeProject.href}
                  className="signal-button signal-button-primary"
                >
                  Read full case study
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="signal-button signal-button-ghost"
                  >
                    Live experience
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <motion.section
        initial={{ y: reduced ? 0 : 24 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="signal-enclavia container"
        aria-labelledby="enclavia-heading"
      >
        <div className="signal-asymmetric-spread">
          <div className="signal-enclavia-narrative">
            <span className="signal-eyebrow">
              Production infrastructure & SEO
            </span>
            <h2 id="enclavia-heading" className="signal-heading">
              A product needs
              <br />
              more than a frontend.
            </h2>
            <p className="signal-text-block">
              At Enclavia, my work connected React interfaces, build-time
              prerendering and containerized delivery. The goal was to carry the
              frontend through to the way it is discovered and served.
            </p>

            <p className="signal-delivery-note">
              Discoverability belongs in the build. Serving configuration
              belongs with the application. Both shaped the way I approached
              frontend delivery.
            </p>

            <div className="signal-spread-actions">
              <Link
                to="/works/enclavia"
                className="signal-button signal-button-primary"
              >
                View Enclavia case study
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="signal-enclavia-visual">
            <figure className="signal-delivery-map">
              <div className="signal-delivery-register">
                <span>Enclavia / Delivery study</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </div>
              <h3>
                From interface
                <br />
                to delivery.
              </h3>
              <ol className="signal-delivery-route">
                {[
                  ['React interface', 'Application source'],
                  ['Build-time prerendering', 'Discoverable page content'],
                  ['Docker + Nginx', 'Brotli-enabled serving configuration'],
                  ['Google Cloud Run', 'Containerized deployment'],
                ].map(([title, detail], index) => (
                  <li key={title}>
                    <span className="signal-delivery-node" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div>
                      <strong>{title}</strong>
                      <span>{detail}</span>
                    </div>
                    <ArrowDown size={17} aria-hidden="true" />
                  </li>
                ))}
              </ol>
              <figcaption>
                Simplified overview of my frontend delivery work.
              </figcaption>
            </figure>
          </div>
        </div>
      </motion.section>

      <section
        className="signal-graphite-panoramic"
        aria-labelledby="js-universe-heading"
      >
        <div className="container">
          <div className="signal-panoramic-header">
            <span className="signal-eyebrow signal-eyebrow-light">
              JavaScript Universe · Interactive learning
            </span>
            <h2
              id="js-universe-heading"
              className="signal-heading signal-heading-light"
            >
              The invisible,
              <br />
              made interactive.
            </h2>
            <p className="signal-panoramic-desc">
              JavaScript Universe turns execution contexts, memory and closures
              into visual instruments you can explore. A learning project built
              around seeing what the code does.
            </p>
          </div>

          <div className="signal-panoramic-visual">
            <figure className="signal-panoramic-figure">
              <motion.img
                style={{ y: reduced ? 0 : imageTravel }}
                src={signalProjects[0].image}
                alt={signalProjects[0].imageAlt}
                className="signal-panoramic-image"
                loading="lazy"
              />
              <figcaption className="signal-panoramic-caption">
                <span>
                  Variables module · conceptual stack and heap simulation
                </span>
                <span className="signal-live-pill">
                  Live experience and source
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="signal-panoramic-anchors">
            <div className="signal-anchor-card">
              <Cpu
                size={24}
                className="signal-anchor-icon"
                aria-hidden="true"
              />
              <h3>Follow the call stack.</h3>
              <p>See execution contexts enter and leave as a program runs.</p>
            </div>
            <div className="signal-anchor-card">
              <Layers
                size={24}
                className="signal-anchor-icon"
                aria-hidden="true"
              />
              <h3>Look inside memory.</h3>
              <p>
                Explore references, object changes and garbage collection
                through a visual model.
              </p>
            </div>
            <div className="signal-anchor-card">
              <ShieldCheck
                size={24}
                className="signal-anchor-icon"
                aria-hidden="true"
              />
              <h3>Make scope tangible.</h3>
              <p>
                Understand why a closure can retain access to its outer
                variables.
              </p>
            </div>
          </div>

          <div className="signal-panoramic-actions">
            <Link
              to="/works/javascript-universe"
              className="signal-button signal-button-light"
            >
              Read JS Universe case study
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={signalProjects[0].liveUrl}
              target="_blank"
              rel="noreferrer"
              className="signal-button signal-button-ghost-light"
            >
              Open live learning engine
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        className="signal-decision-spread container"
        aria-labelledby="decision-heading"
      >
        <div className="signal-section-head">
          <div>
            <span className="signal-eyebrow">Engineering decisions</span>
            <h2 id="decision-heading" className="signal-heading">
              The work behind
              <br />
              the working interface.
            </h2>
          </div>
          <p className="signal-section-lead">
            A closer look at Proposal Capture: separate long-running work from
            the request, then finish with a defined document stage.
          </p>
        </div>

        <div
          className="signal-decision-diagram"
          aria-label="Simplified responsibility map, not an execution topology"
        >
          <div className="signal-diagram-step">
            <FileText
              size={20}
              className="signal-step-icon"
              aria-hidden="true"
            />
            <div className="signal-step-title">Document interpretation</div>
            <div className="signal-step-detail">
              FastAPI and solicitation extraction
            </div>
          </div>
          <div className="signal-diagram-arrow" aria-hidden="true">
            /
          </div>
          <div className="signal-diagram-step">
            <Database
              size={20}
              className="signal-step-icon"
              aria-hidden="true"
            />
            <div className="signal-step-title">Relevant context</div>
            <div className="signal-step-detail">
              PostgreSQL and pgvector semantic retrieval
            </div>
          </div>
          <div className="signal-diagram-arrow" aria-hidden="true">
            /
          </div>
          <div className="signal-diagram-step">
            <Layers size={20} className="signal-step-icon" aria-hidden="true" />
            <div className="signal-step-title">Background work</div>
            <div className="signal-step-detail">
              Durable asynchronous jobs, separate from request handling
            </div>
          </div>
          <div className="signal-diagram-arrow" aria-hidden="true">
            /
          </div>
          <div className="signal-diagram-step">
            <CheckCircle2
              size={20}
              className="signal-step-icon"
              aria-hidden="true"
            />
            <div className="signal-step-title">Document output</div>
            <div className="signal-step-detail">
              Deterministic PDF compilation with WeasyPrint
            </div>
          </div>
        </div>

        <div className="signal-decision-columns">
          <div className="signal-decision-card">
            <h3>Separation of request and computation</h3>
            <p>
              Document processing can outlast a web request. I used durable
              background jobs to coordinate the stages, keeping longer-running
              computation separate from the interface.
            </p>
          </div>
          <div className="signal-decision-card">
            <h3>Deterministic document compilation</h3>
            <p>
              The pipeline finishes with WeasyPrint. Keeping PDF compilation as
              a defined stage makes document output an intentional part of the
              workflow.
            </p>
          </div>
        </div>

        <div className="signal-decision-link">
          <Link to="/works/proposal-capture" className="signal-text-link">
            Explore Proposal Capture engineering choices
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <motion.section
        initial={{ y: reduced ? 0 : 24 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="signal-human-context container"
        aria-labelledby="human-heading"
      >
        <div className="signal-human-grid">
          <figure className="signal-portrait-figure">
            <img
              src={signalIdentity.portrait}
              alt="Gangaprasad Boddawar"
              className="signal-portrait-image"
              loading="lazy"
            />
            <figcaption className="signal-portrait-caption">
              <strong>Gangaprasad Boddawar</strong>
              <span>Nanded, India · Full-stack & AI Systems Engineer</span>
            </figcaption>
          </figure>

          <div className="signal-human-narrative">
            <span className="signal-eyebrow">Background & practice</span>
            <h2 id="human-heading" className="signal-heading">
              I like knowing how
              <br />
              the pieces fit.
            </h2>
            <p className="signal-human-lead">
              I follow problems from the human interface through data pipelines
              and infrastructure down to containerized delivery.
            </p>
            <p className="signal-human-body">
              That also means making everyday workflows clearer. In Mane Mess, I
              worked across customer and admin experiences, meal subscriptions
              and QR-based attendance.{' '}
              <Link to="/works/mane-mess" className="signal-inline-link">
                See that workflow <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </p>

            <div className="signal-career-mini">
              <h3 className="signal-career-title">Selected experience</h3>
              <ul className="signal-career-list">
                {signalCareer.map((job) => (
                  <li key={job.id} className="signal-career-item">
                    <div className="signal-career-header">
                      <strong>{job.company}</strong>
                      <span className="signal-career-period">{job.period}</span>
                    </div>
                    <span className="signal-career-role">{job.position}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="signal-human-actions">
              <Link to="/about" className="signal-button signal-button-primary">
                More about my background
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={signalIdentity.resume}
                target="_blank"
                rel="noreferrer"
                className="signal-button signal-button-outline"
              >
                Download résumé
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      <section
        className="signal-contact-close container"
        aria-labelledby="close-heading"
      >
        <div className="signal-close-card">
          <span className="signal-eyebrow">Let’s connect</span>
          <h2 id="close-heading" className="signal-close-title">
            Have a system to build or an engineering role to fill?
          </h2>
          <p className="signal-close-desc">
            Let’s talk about the people, the problem and what needs to work.
          </p>
          <a
            href={`mailto:${signalIdentity.email}`}
            className="signal-close-email"
          >
            {signalIdentity.email}
            <ArrowUpRight size={28} aria-hidden="true" />
          </a>
          <div className="signal-close-actions">
            <Link to="/contact" className="signal-button signal-button-primary">
              Start a conversation
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/works" className="signal-button signal-button-ghost">
              Browse all 9 project studies
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
