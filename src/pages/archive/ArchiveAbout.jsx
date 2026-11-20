import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { archiveIdentity, archiveCareer, archiveEducation, archiveProjects } from "../../data/archivePortfolio";
import "../../styles/atlas-about.css";

const portraitPrefix = import.meta.env.BASE_URL + "assets/cinema/portrait-";
const notes = [
  ["javascript-universe", "Make runtime behavior visible.", "A reader can follow two references to the same object, then change the object and see both names update."],
  ["enclavia", "Follow an interface into production.", "The React work continues beyond the screen: prerendered pages, compressed assets and delivery on Cloud Run."],
  ["mane-mess", "Start with a daily routine.", "A meal subscription in Nanded connects the customer’s daily tiffin to a QR attendance record."],
];

function Kicker({number, children}) {
  return <div className="aa-kicker"><span aria-hidden="true">{number}</span>{children}</div>;
}
export default function ArchiveAbout() {
  return <article className="aa-author">
    <div className="aa-bound">
      <div className="aa-imprint"><span>Engineering atlas</span><span>About the author</span></div>
      <header className="aa-opening">
        <figure className="aa-portrait">
          <div><img src={portraitPrefix + "672.webp"} srcSet={[448,672,896].map(w=>portraitPrefix+w+".webp "+w+"w").join(", ")} sizes="(max-width: 660px) 74vw, (max-width: 1400px) 38vw, 500px" width="896" height="1200" alt="Portrait of Gangaprasad Boddawar" /></div>
          <figcaption><span>Fig. 01</span><span>Nanded, Maharashtra</span></figcaption>
        </figure>
        <div className="aa-letter">
          <p className="aa-role">{archiveIdentity.role}</p>
          <h1>Gangaprasad<br/><em>Boddawar.</em></h1>
          <p className="aa-lead">I like building things that make an invisible process easier to understand.</p>
          <p className="aa-body">Sometimes that means showing where JavaScript stores a value. Sometimes it means connecting a meal subscription to the person collecting lunch. Both are part of my work as an engineer in Nanded.</p>
          <div className="aa-actions"><a href={archiveIdentity.resume} target="_blank" rel="noreferrer">Read my résumé <ArrowUpRight size={16}/></a><Link to="/contact">Get in touch <ArrowRight size={16}/></Link></div>
        </div>
      </header>
    </div>
    <section className="aa-notes" aria-labelledby="aa-notes-title">
      <div className="aa-bound">
        <Kicker number="01">From the portfolio</Kicker>
        <h2 id="aa-notes-title">Three notes <em>from practice.</em></h2>
        <ol>{notes.map(([slug, title, text],i)=>{
          const project=archiveProjects.find(p=>p.slug===slug);
          return <li key={slug}><span className="aa-counter">0{i+1} / {project.title}</span><h3>{title}</h3><p>{text}</p><Link to={project.href} aria-label={`Read the ${project.title} study`}>Read study <ArrowRight size={16}/></Link></li>;
        })}</ol>
      </div>
    </section>
    <div className="aa-bound">
      <section className="aa-record" aria-labelledby="aa-career-title">
        <header><Kicker number="02">Experience</Kicker><h2 id="aa-career-title">Work <em>record.</em></h2></header>
        <ol>{archiveCareer.map(role=><li key={role.id}><span className="aa-period">{role.period}</span><div><h3>{role.company}</h3><strong>{role.position}</strong><p>{role.description}</p>{role.url&&<a href={role.url} target="_blank" rel="noreferrer">Visit {role.company} <ArrowUpRight size={14}/></a>}</div></li>)}</ol>
      </section>
      <section className="aa-record" aria-labelledby="aa-study-title">
        <header><Kicker number="03">Education</Kicker><h2 id="aa-study-title">Study <em>record.</em></h2></header>
        <div><ol>{archiveEducation.degrees.map(deg=><li key={deg.id}><span className="aa-period">{deg.period}</span><div><h3>{deg.degree}</h3><strong>{deg.institution}</strong><p>{deg.location}</p><p>{deg.description}</p></div></li>)}</ol>
        <details className="aa-learning"><summary>Further technical learning <span aria-hidden="true">+</span></summary><ul>{archiveEducation.additionalLearning.map(item=><li key={item.title}><strong>{item.title}</strong><span>{item.platform} · {item.year}</span></li>)}</ul></details></div>
      </section>
      <div className="aa-signoff"><span>Have a role or project in mind?</span><Link to="/contact">Let’s talk <ArrowUpRight size={27}/></Link></div>
    </div>
  </article>;
}
