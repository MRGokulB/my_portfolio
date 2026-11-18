import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { archiveIdentity, archiveProjects } from "../../data/archivePortfolio";
import LayeredIntro from "./LayeredIntro";
import FolioSurface from "./FolioSurface";
export default function ArchiveHome() {
  const js = archiveProjects[1],
    mess = archiveProjects[2],
    proposal = archiveProjects[3],
    host = useRef(null),
    reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({
    target: host,
    offset: ["start end", "end start"],
  });
  const x = useTransform(p, [0, 1], [70, -70]);
  return (
    <div className="archive-home">
      <LayeredIntro />
      <section
        id="archive-folio"
        ref={host}
        className="archive-js-spread"
        aria-labelledby="archive-js-title"
      >
        <div className="archive-spread-register">
          <span>02 / Interactive learning</span>
          <span>Concepts you can manipulate</span>
        </div>
        <motion.h2 id="archive-js-title" style={reduced ? {} : { x }}>
          JavaScript <span>Universe</span>
        </motion.h2>
        <div className="archive-js-artifact">
          <FolioSurface project={js} />
        </div>
        <div className="archive-spread-foot">
          <p>
            {js.delivery}
            <br />
            <span>My role: {js.role}.</span>
          </p>
          <Link to={js.href}>
            Open the learning study{" "}
            <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section
        className="archive-paired-folio"
        aria-label="Local product and AI workflow projects"
      >
        <article className="archive-mess">
          <div className="archive-spread-register">
            <span>03 / Everyday services</span>
            <span>Customer to kitchen</span>
          </div>
          <FolioSurface project={mess} />
          <div className="archive-mess-title">
            <h2>Mane Mess</h2>
            <Link to={mess.href} aria-label="Open Mane Mess study">
              <ArrowUpRight size={32} aria-hidden="true" />
            </Link>
          </div>
          <p>
            Subscriptions, customer and admin portals, and QR-based daily
            tracking, connected around a local meal service.
          </p>
        </article>
        <article className="archive-private-record">
          <span>04 / Private project record</span>
          <h2>
            Proposal
            <br />
            Capture
          </h2>
          <p>
            Documents in.
            <br />A defined workflow behind the output.
          </p>
          <ol>
            {proposal.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ol>
          <Link to={proposal.href}>
            Read the study <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
          <small>Written evidence and a supplied system overview.</small>
        </article>
      </section>
      <section className="archive-end-sheet">
        <div>
          <p>Selected pages from a larger body of work.</p>
          <Link to="/works">
            Open the complete index{" "}
            <span>{archiveProjects.length} projects</span>
            <ArrowRight size={28} aria-hidden="true" />
          </Link>
        </div>
        <div className="archive-human-signature">
          <img
            src={archiveIdentity.portrait}
            alt="Gangaprasad Boddawar"
            loading="lazy"
          />
          <p>
            Built by Gangaprasad.
            <br />
            <Link to="/about">A little more about me ↗</Link>
          </p>
        </div>
      </section>
      <div className="archive-correspondence">
        <p>Next, a conversation.</p>
        <Link to="/contact">
          {archiveIdentity.email}
          <ArrowUpRight size={24} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
