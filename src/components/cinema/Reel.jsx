import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ScanLine } from "lucide-react";
import { archiveIdentity, archiveProjects } from "../../data/archivePortfolio";
import "../../styles/cinema-reel.css";

const still = (name) => `${import.meta.env.BASE_URL}assets/cinema/${name}.webp`;
const prints = [
  {
    slug: "javascript-universe",
    discipline: "Learning",
    idea: "Make a reference visible.",
    note: "I paired code with moving models of the stack and heap. A learner can step through an operation and see which part of memory changes.",
    pictures: [
      ["js-light-lesson", "Light-theme Stack vs Heap lesson on step three: let alias = user", "Variables lesson · step 3 of 5"],
      ["js-light-detail", "Two arrows from user and alias point to the same object in the heap", "Lesson detail · two names, one object"],
    ],
  },
  {
    slug: "herbs-magic",
    discipline: "Commerce",
    idea: "From campaign to catalogue.",
    note: "The home page introduces the range through photography. Open Best Sellers and the same products become easier to compare by category and price. My work connected the React storefront to its product data.",
    pictures: [
      ["herbs-magic-v3", "Herbs Magic storefront with its botanical campaign and product shelf", "Storefront · landing page"],
      ["herbs-catalogue", "Best Sellers product cards with prices and add-to-cart buttons", "Best Sellers · comparing products", "herbs-catalogue-mobile"],
    ],
  },
  {
    slug: "enclavia",
    discipline: "Enterprise AI",
    idea: "A public face for a private platform.",
    note: "I built React interfaces and prerendered pages for discovery, then packaged the frontend with Nginx and deployed it on Cloud Run.",
    pictures: [
      ["enclavia-showcase", "Public Intelligence OS product page with an overview diagram", "Product site · Intelligence OS"],
      ["enclavia-platform", "Public Enclavia landing page explaining customer control over data and AI", "Public site · customer data message"],
    ],
  },
  {
    slug: "dsa-universe",
    discipline: "Algorithms",
    idea: "Which branch comes next?",
    note: "The target is 40. At node 30, the search rules out the left branch. I paired each comparison with a highlighted node so a learner can follow the decision before taking the next step.",
    pictures: [
      ["dsa-light-lesson", "DSA Universe in light mode with Trees selected and its binary search tree lesson open", "Trees lesson · search for 40"],
      ["dsa-light-detail", "The tree highlights node 30 on step two; the explanation directs the search right toward 40", "Search detail · step 2 of 3"],
    ],
  },
].map((print) => ({
  ...print,
  project: archiveProjects.find((project) => project.slug === print.slug),
}));
const passes = [
  ["Read", "Interpret the solicitation requirements."],
  ["Retrieve", "Find relevant context with semantic search."],
  ["Queue", "Send longer work to durable background jobs."],
  ["Compile", "Produce a repeatable PDF with WeasyPrint."],
];

function LightTable() {
  const [selection, setSelection] = useState({ index: 0, detail: false });
  const reduced = useReducedMotion();
  const { index, detail } = selection;
  const print = prints[index];
  const number = String(index + 1).padStart(2, "0");
  const [filename, alt, caption, phoneStill] = print.pictures[Number(detail)];
  return (
    <section className="cr-table" id="selected-work" aria-labelledby="cr-table-title">
      <div className="cr-inner">
        <div className="cr-register"><span>02 / The light table</span><span>Selected from the index</span></div>
        <div className="cr-table-heading">
          <h2 id="cr-table-title" tabIndex={-1}>Selected <i>work.</i></h2>
          <Link to="/works" className="cr-text-link">All {archiveProjects.length} projects <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </div>
        <div className="cr-contact-strip" role="group" aria-label="Choose a featured project">
          {prints.map((item, position) => (
            <button type="button" key={item.slug} aria-pressed={index === position} aria-controls="cr-print" onClick={() => setSelection({ index: position, detail: false })}>
              <span className="cr-thumb" aria-hidden="true"><img src={still(item.pictures[0][0])} alt="" loading="lazy" /></span>
              <span className="cr-tab-label"><small>0{position + 1}</small>{item.project.title}</span>
            </button>
          ))}
        </div>
        <div id="cr-print" className="cr-print">
          <figure>
            <div className={`cr-easel cr-easel--${print.slug}`}>
              <span className="cr-paper-code" aria-hidden="true">GB—{number} / {detail ? "B" : "A"}</span>
              <Link className="cr-window" to={print.project.href} aria-label={`Open the ${print.project.title} case study`}>
                <AnimatePresence initial={false}>
                  <motion.div key={`${index}-${detail}`} className="cr-exposure"
                    initial={reduced ? false : { y: "8%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.38, ease: [0.2, 0.8, 0.2, 1] }}>
                    <picture>
                      {phoneStill && <source media="(max-width: 600px)" srcSet={still(phoneStill)} />}
                      <img src={still(filename)} alt={alt} loading="lazy" />
                    </picture>
                  </motion.div>
                </AnimatePresence>
              </Link>
              <span className="cr-registration" aria-hidden="true">⊕</span>
            </div>
            <figcaption aria-live="polite"><span>Fig. {number}{detail ? "b" : "a"}</span>{caption}</figcaption>
          </figure>
          <div className="cr-caption">
            <span className="cr-counter"><b>{number}</b><span>/ {print.discipline}</span></span>
            <h3>{print.idea}</h3>
            <p>{print.note}</p>
            <div className="cr-print-actions">
              <button type="button" aria-pressed={detail} onClick={() => setSelection({ index, detail: !detail })}><ScanLine size={18} aria-hidden="true" />{detail ? "Show overview" : "Inspect detail"}</button>
              <Link className="cr-text-link" to={print.project.href}>Read the study <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSheet() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 60%"] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const proposal = archiveProjects.find((project) => project.slug === "proposal-capture");
  return (
    <section ref={ref} className="cr-process" aria-labelledby="cr-process-title">
      <div className="cr-inner">
        <div className="cr-register"><span>03 / Engineering notes</span><span>Private project</span></div>
        <div className="cr-process-grid">
          <div className="cr-process-copy">
            <h2 id="cr-process-title">Between the brief <i>and the PDF.</i></h2>
            <p>In Proposal Capture, the interface ends long before the work does. Four stages take a solicitation from source material to a finished document.</p>
            <Link to={proposal.href} className="cr-text-link">Inside Proposal Capture <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <figure className="cr-drawing">
            <div className="cr-drawing-head"><span>Workflow study</span><span>FIG. 05</span></div>
            <ol className="cr-pass-list">
              <motion.li aria-hidden="true" role="presentation" className="cr-pass-line" style={{ scaleY: reduced ? 1 : progress }} />
              {passes.map(([title, note], index) => (
                <li className="cr-pass" key={title}>
                  <span aria-hidden="true" className="cr-pass-node" />
                  <span className="cr-pass-index" aria-hidden="true">0{index + 1}</span>
                  <div><strong>{title}</strong><p>{note}</p></div>
                </li>
              ))}
            </ol>
            <figcaption className="cr-drawing-foot">Process diagram / no client documents shown</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default function Reel() {
  return (
    <div className="cr-reel">
      <LightTable />
      <ProcessSheet />
      <section className="cr-close" aria-labelledby="cr-close-title">
        <div className="cr-inner">
          <div className="cr-register"><span>04 / Correspondence</span><span>Nanded, India</span></div>
          <div className="cr-close-content">
            <h2 id="cr-close-title">Have a role <i>in mind?</i></h2>
            <div>
              <Link className="cr-contact-link" to="/contact">Get in touch <ArrowRight aria-hidden="true" size={24} /></Link>
              <a className="cr-text-link" href={archiveIdentity.resume} target="_blank" rel="noreferrer">Read my résumé <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
