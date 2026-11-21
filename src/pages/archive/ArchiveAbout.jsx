import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { archiveIdentity, archiveCareer, archiveEducation, archiveProjects } from "../../data/archivePortfolio";
import "../../styles/atlas-about.css";

const portraitPrefix = import.meta.env.BASE_URL + "assets/cinema/portrait-";
const notes = [
  ["mane-mess", "The kitchen and its customers.", "At Mane Mess, the meal plan a customer chooses has to make sense to the person handing out the tiffin. I built software for both sides."],
  ["enclavia", "The browser and its server.", "At Enclavia, I worked on the React interface and how it reaches the browser, from prerendering public pages to packaging them for Cloud Run."],
  ["dsa-universe", "An algorithm and its reader.", "For DSA Universe, I built visual lessons that let a learner follow the comparisons behind a search, one decision at a time."],
];

export default function ArchiveAbout() {
  return <article className="aa-author handoff-about hi-page">
    <div className="aa-bound">
      <header className="aa-opening">
        <figure className="aa-portrait">
          <div><img src={portraitPrefix + "672.webp"} srcSet={[448,672,896].map(w=>portraitPrefix+w+".webp "+w+"w").join(", ")} sizes="(max-width: 660px) 74vw, (max-width: 1400px) 38vw, 500px" width="896" height="1200" alt="Portrait of Gangaprasad Boddawar" /></div>
          <figcaption>Nanded, Maharashtra</figcaption>
        </figure>
        <div className="aa-letter">
          <p className="aa-role">{archiveIdentity.role}</p>
          <h1>Gangaprasad<br/><em>Boddawar.</em></h1>
          <p className="aa-lead">I like the part of a project where two people need the same software to do different things.</p>
          <p className="aa-body">I’m a full-stack and AI engineer based in Nanded, India. My work spans customer-facing products, cloud delivery and interactive teaching tools.</p>
          <div className="aa-actions"><a href={archiveIdentity.resume} target="_blank" rel="noreferrer">Read my résumé <ArrowUpRight size={16}/></a><Link to="/contact">Get in touch <ArrowRight size={16}/></Link></div>
        </div>
      </header>
    </div>
    <section className="aa-notes" aria-labelledby="aa-notes-title">
      <div className="aa-bound">
        <h2 id="aa-notes-title">Where my work <em>connects.</em></h2>
        <ol>{notes.map(([slug, title, text])=>{
          const project=archiveProjects.find(p=>p.slug===slug);
          return <li key={slug}><span className="aa-counter">{project.title}</span><h3>{title}</h3><p>{text}</p><Link to={project.href}>Read the {project.title} study <ArrowRight size={16} aria-hidden="true"/></Link></li>;
        })}</ol>
      </div>
    </section>
    <div className="aa-bound">
      <section className="aa-record" aria-labelledby="aa-career-title">
        <header><h2 id="aa-career-title">Experience.</h2></header>
        <ol>{archiveCareer.map(role=><li key={role.id}><span className="aa-period">{role.period}</span><div><h3>{role.company}</h3><strong>{role.position}</strong><p>{role.description}</p>{role.url&&<a href={role.url} target="_blank" rel="noreferrer">Visit {role.company} <ArrowUpRight size={14}/></a>}</div></li>)}</ol>
      </section>
      <section className="aa-record" aria-labelledby="aa-study-title">
        <header><h2 id="aa-study-title">Education.</h2></header>
        <div><ol>{archiveEducation.degrees.map(deg=><li key={deg.id}><span className="aa-period">{deg.period}</span><div><h3>{deg.degree}</h3><strong>{deg.institution}</strong><p>{deg.location}</p><p>{deg.description}</p></div></li>)}</ol>
        <details className="aa-learning"><summary>Further technical learning <span aria-hidden="true">+</span></summary><ul>{archiveEducation.additionalLearning.map(item=><li key={item.title}><strong>{item.title}</strong><span>{item.platform} · {item.year}</span></li>)}</ul></details></div>
      </section>
      <div className="aa-signoff"><span>Have a role or project in mind?</span><Link to="/contact">Let’s talk <ArrowUpRight size={27}/></Link></div>
    </div>
  </article>;
}
