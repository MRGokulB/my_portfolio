import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Link2 } from "lucide-react";
import { archiveIdentity, archiveProjects } from "../../data/archivePortfolio";
import FolioSurface from "../../components/archive/FolioSurface";
import TreeStudy from "../../components/optic/TreeStudy";
import { maneEvidence } from "../../data/maneEvidence";
import "../../styles/field-case.css";

const number = value => String(value).padStart(2, "0");

const handoffs = {
  "mane-mess": ["Meal subscription", "Daily tiffin collection"],
  enclavia: ["React interface", "Cloud Run deployment"],
  "dsa-universe": ["A search target", "A sequence of comparisons"],
  "proposal-capture": ["Solicitation documents", "A compiled proposal"],
  "advertisement-compliance": ["Assigned task", "Shared progress"],
  "gps-management": ["Candidate documents", "Searchable matches"],
  "herbs-magic": ["Product catalogue", "Customer checkout"],
  "gcon-nanded": ["Administrator upload", "Student notice"],
};

function External({ href, children }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true" /></a>;
}

const extraPlates = {
  "dsa-universe": [
    ["detail", "Tree detail", "dsa-light-detail", "At step two, the search is at 30. To find 40, the next comparison is on the right."],
  ],
};

function SharePlate({ address }) {
  const [state, setState] = useState("ready");
  async function copy() {
    try { await navigator.clipboard.writeText(address); setState("copied"); }
    catch { setState("manual"); }
  }
  return <>
    <button type="button" className="fc-copy-plate" onClick={copy}><Link2 size={15} aria-hidden="true"/> Copy this view</button>
    <span className="fc-share-status" role="status">{state==="copied" ? "Link copied." : state==="manual" ? "Select and copy the link below." : ""}</span>
    {state==="manual" && <input className="fc-share-field" aria-label="Link to this view" value={address} readOnly onFocus={event=>event.target.select()}/>}
  </>;
}

function ProjectFigure({ project }) {
  const [params] = useSearchParams();
  const isMane = project.slug === "mane-mess";
  const variants = isMane || extraPlates[project.slug];
  const id = params.get("plate");
  const plates = isMane ? maneEvidence : [
    { id: "lesson", label: "Full lesson", image: project.image, alt: project.imageAlt, caption: project.captureNote },
    ...(extraPlates[project.slug] ?? []).map(([key,label,file,caption])=>({id:key,label,image:import.meta.env.BASE_URL+"assets/cinema/"+file+".webp",alt:caption,caption})),
  ];
  const plate = plates.find(item=>item.id===id) || plates[0];
  const figure = useRef(null);
  const enterAtPlate = useRef(Boolean(variants && id && plates.some(item=>item.id===id)));
  useEffect(()=>{
    if (!enterAtPlate.current) return;
    const frame = requestAnimationFrame(()=>figure.current?.scrollIntoView({block:"start",behavior:"instant"}));
    return ()=>cancelAnimationFrame(frame);
  },[]);
  function platePath(which) {
    const next = new URLSearchParams(params);
    next.set("plate",which);
    return project.href+"?"+next.toString();
  }
  const share = new URL(window.location.href);
  share.hash = platePath(plate.id);
  return (
    <figure className="fc-figure" ref={figure}>
      <div className="fc-frame" data-study-image>
        <FolioSurface key={project.slug} project={plate.id==="lesson" ? project : {...project,image:plate.image,imageAlt:plate.alt}} depth={project.slug === "enclavia"} priority />
      </div>
      {variants && <nav className="fc-plates" aria-label="Evidence views">{plates.map((item,i)=>
        <Link key={item.id} replace to={platePath(item.id)} aria-current={item===plate ? "true" : undefined}>
          <small aria-hidden="true">{number(i+1)}</small>{item.label}
        </Link>)}</nav>}
      <figcaption>
        <span className="fc-label">Fig. {number(plates.indexOf(plate)+1)} / {project.evidenceLabel}</span>
        <p>{plate.caption}</p>
        <div className="fc-links">
          {project.artifactUrl && project.artifactUrl !== project.liveUrl &&
            <External href={project.artifactUrl}>{project.artifactLinkLabel}</External>}
          {plate.image && <External href={plate.image}>View full-size image</External>}
          {variants && <SharePlate key={plate.id} address={share.href}/>}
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
      <section className="fc fc-missing handoff-case hi-page">
        <p className="fc-label">Project index</p><h1>Project not found.</h1>
        <p>No project in this portfolio uses the address “{slug}”.</p>
        <Link className="fc-back" to="/works"><ArrowLeft size={16} aria-hidden="true" />All projects</Link>
      </section>
    );
  }
  const next = archiveProjects[(index + 1) % archiveProjects.length];
  const email = `mailto:${archiveIdentity.email}?subject=${encodeURIComponent("About " + project.title)}`;

  return (
    <article className="fc handoff-case hi-page">
      <div className="fc-inner">
        <div className="fc-mast">
          <Link className="fc-back" to="/works"><ArrowLeft size={16} aria-hidden="true" />All projects</Link>
          <span className="fc-label">Project {number(project.index)} of {number(archiveProjects.length)}</span>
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
        {handoffs[slug] && (
          <section className="hc-handoff" aria-label="Project handoff">
            <span className="hi-label">The handoff</span>
            <p>{handoffs[slug][0]} <ArrowRight aria-label="to" role="img" /> <em>{handoffs[slug][1]}</em></p>
          </section>
        )}
        <div className="fc-notes">
          <section className="fc-brief">
            <h2 className="fc-label">The brief</h2><p>{project.problem}</p>
          </section>
          <section className="fc-contributions">
            <h2>What I built</h2>
            <ol>{project.contribution.map((line, position) => <li key={line}><span aria-hidden="true">{number(position + 1)}</span>{line}</li>)}</ol>
          </section>
        </div>
        {slug === "dsa-universe" && <TreeStudy casePage />}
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
          <div><span className="fc-label">Next project</span><Link className="fc-next" to={next.href}>{next.title}<ArrowRight aria-hidden="true" /></Link></div>
          <a className="fc-discuss" href={email}>Discuss this project <ArrowUpRight size={17} aria-hidden="true" /></a>
        </footer>
      </div>
    </article>
  );
}
