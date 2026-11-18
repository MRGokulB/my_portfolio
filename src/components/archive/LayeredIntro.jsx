import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { archiveIdentity, archiveProjects } from "../../data/archivePortfolio";
import FolioSurface from "./FolioSurface";
export default function LayeredIntro() {
  const host = useRef(null),
    reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({
    target: host,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(p, { stiffness: 150, damping: 30, mass: 0.65 });
  const titleY = useTransform(progress, [0, 0.5], ["0%", "-125%"]),
    titleOpacity = useTransform(progress, [0, 0.2, 0.44], [1, 1, 0]);
  const artY = useTransform(progress, [0, 0.6], ["0%", "-75%"]),
    artRotate = useTransform(progress, [0, 0.6], [-6, 9]),
    artScale = useTransform(progress, [0, 0.6], [1, 1.12]),
    artOpacity = useTransform(progress, [0, 0.25, 0.57], [1, 1, 0]);
  const plateY = useTransform(progress, [0.1, 0.6], ["150%", "0%"]),
    plateRotate = useTransform(progress, [0.1, 0.6], [7, 0]);
  const noteY = useTransform(progress, [0.38, 0.68], [24, 0]),
    noteOpacity = useTransform(progress, [0.38, 0.65], [0, 1]);
  const project = archiveProjects[0];
  return (
    <section
      ref={host}
      className={`archive-intro${reduced ? " intro-still" : ""}`}
      aria-labelledby="archive-title"
    >
      <div className="archive-intro-stage">
        <span className="intro-back-type" aria-hidden="true">
          g/b
        </span>
        <motion.img
          className="intro-brand-art"
          src={archiveIdentity.art}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          style={
            reduced
              ? {}
              : {
                  y: artY,
                  rotate: artRotate,
                  scale: artScale,
                  opacity: artOpacity,
                }
          }
        />
        <motion.div
          className="intro-title-plane"
          style={reduced ? {} : { y: titleY, opacity: titleOpacity }}
        >
          <p>Gangaprasad Boddawar / Full-stack & AI engineer</p>
          <h1 id="archive-title">
            Inside
            <br />
            <span>the work.</span>
          </h1>
          <div className="intro-cover-bottom">
            <p>
              Interfaces, intelligence,
              <br />
              and everything between.
            </p>
            <a
              href="#/works"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                const intro = host.current;
                const desktop = matchMedia("(min-width:761px)").matches;
                const headerOffset =
                  document
                    .querySelector(".archive-header")
                    .getBoundingClientRect().height + 20;
                const top =
                  !reduced && desktop
                    ? intro.offsetTop + intro.offsetHeight - innerHeight - 160
                    : document
                        .querySelector(".intro-product-plane")
                        .getBoundingClientRect().top +
                      scrollY -
                      headerOffset;
                scrollTo({ top, behavior: reduced ? "instant" : "smooth" });
              }}
            >
              Skip to the folio <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
        <motion.div
          className="intro-product-plane"
          style={reduced ? {} : { y: plateY, rotate: plateRotate }}
        >
          <FolioSurface
            project={project}
            depth
            priority
            storyProgress={progress}
          />
          <div className="intro-product-register">
            <h2>Enclavia.ai</h2>
            <Link to={project.href}>
              Open project <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
        <motion.aside
          className="intro-contribution"
          style={reduced ? {} : { y: noteY, opacity: noteOpacity }}
        >
          <span>01 / Enterprise AI</span>
          <h2>
            The interface
            <br />
            is the beginning.
          </h2>
          <p>
            My work at Enclavia connects React interfaces, build-time
            prerendering and containerized Cloud Run delivery.
          </p>
          <p className="intro-lens-hint">
            Switch to Engineering to look beneath the surface.
          </p>
        </motion.aside>
        <div className="intro-scroll-note" aria-hidden="true">
          <span>Scroll to open</span>
          <motion.i style={{ scaleX: p }} />
        </div>
      </div>
    </section>
  );
}
