import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, MapPin } from 'lucide-react';
import Experience from '../components/sections/Experience';
import Education from '../components/sections/Education';
import { signalIdentity } from '../data/signalPortfolio';
import '../styles/signal-about.css';

const practices = [
  {
    name: 'The interface',
    detail: 'Make a complex job feel understandable.',
    text: 'I build React and Next.js interfaces around the task someone is trying to complete. Clear state, readable information and the small details of an interaction matter.',
    tools: ['React / Next.js', 'TypeScript', 'Accessible interactions'],
    project: 'JavaScript Universe',
    href: '/works/javascript-universe',
  },
  {
    name: 'The intelligence',
    detail: 'Connect the model to a useful workflow.',
    text: 'Document processing, semantic retrieval and structured output become useful when they are part of a defined process. My work connects those capabilities with APIs and durable jobs.',
    tools: [
      'Python / FastAPI',
      'PostgreSQL / pgvector',
      'Asynchronous workflows',
    ],
    project: 'Proposal Capture',
    href: '/works/proposal-capture',
  },
  {
    name: 'The delivery',
    detail: 'Carry the work into production.',
    text: 'I work on the serving and deployment details too: containers, build pipelines, frontend delivery and the boundary between services. The interface is one part of the whole path.',
    tools: ['Docker / Nginx', 'Cloud Run / Cloud Build', 'Service boundaries'],
    project: 'Enclavia.ai',
    href: '/works/enclavia',
  },
];

export default function AboutPage() {
  const [active, setActive] = useState(0);
  const practice = practices[active];
  return (
    <div className="signal-about-page">
      <section className="about-cover container">
        <p className="about-intro-label">Gangaprasad Boddawar / About</p>
        <h1>
          The person
          <br />
          joining the dots.
        </h1>
        <div className="about-cover-grid">
          <figure className="about-portrait">
            <img
              src={signalIdentity.portrait}
              alt="Gangaprasad Boddawar"
              width="896"
              height="1200"
            />
            <figcaption>
              <MapPin size={16} aria-hidden="true" /> Nanded, Maharashtra
            </figcaption>
          </figure>
          <div className="about-letter">
            <h2>
              I like knowing how
              <br />
              the pieces fit.
            </h2>
            <p>
              I’m Gangaprasad, a full-stack and AI engineer working across
              interfaces, data workflows and cloud delivery.
            </p>
            <p>
              My work moves from visual learning experiences to enterprise AI
              products and everyday local services. Different subjects, with the
              same interest in making the complete system useful.
            </p>
            <p>
              I enjoy following a problem through: what someone needs to do, how
              the interface helps them, and what needs to happen behind it.
            </p>
            <a
              className="button button-primary"
              href={signalIdentity.resume}
              target="_blank"
              rel="noreferrer"
            >
              Read my résumé <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <div className="about-working-note">
              <span>Based in India.</span>
              <span>Open to conversations with remote teams.</span>
            </div>
          </div>
        </div>
      </section>
      <section className="about-practice" aria-labelledby="practice-title">
        <div className="container">
          <div className="about-practice-title">
            <h2 id="practice-title">
              One problem.
              <br />
              More than one perspective.
            </h2>
            <p>Explore the parts of the work I connect.</p>
          </div>
          <div className="about-practice-grid">
            <div
              className="practice-selectors"
              role="group"
              aria-label="Explore engineering practice"
            >
              {practices.map((item, index) => (
                <button
                  type="button"
                  aria-pressed={active === index}
                  key={item.name}
                  onClick={() => setActive(index)}
                >
                  <span>{item.name}</span>
                  <ArrowUpRight size={24} aria-hidden="true" />
                </button>
              ))}
            </div>
            <div className="practice-detail" aria-live="polite">
              <h3>{practice.detail}</h3>
              <p>{practice.text}</p>
              <ul>
                {practice.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <Link to={practice.href}>
                See it in {practice.project}{' '}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Experience />
      <Education />
    </div>
  );
}
