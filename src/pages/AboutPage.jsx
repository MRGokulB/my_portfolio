import { ArrowUpRight, Award, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import PortraitDepth3D from '../components/atelier/PortraitDepth3D';
import ExperienceLedger from '../components/atelier/ExperienceLedger';
import ClosingAtelier from '../components/atelier/ClosingAtelier';

export default function AboutPage() {
  const { personal, education, certifications } = portfolioData;

  return (
    <>
      <section className="about-atelier container">
        <header className="atelier-page-head">
          <div className="atelier-head-main">
            <h1>The person behind the pull requests.</h1>
            <p className="atelier-head-lead">
              Full stack and AI systems from browser pixels to Cloud Run.
            </p>
          </div>
          <span className="atelier-head-meta">
            <MapPin size={14} aria-hidden="true" /> Nanded, Maharashtra
          </span>
        </header>

        <div className="about-spread-grid">
          <div className="about-specimen-col">
            <PortraitDepth3D />
            <p className="portrait-caption">
              Interactive 3D depth relief generated from studio portrait. Move pointer or switch
              inspection passes.
            </p>
          </div>

          <div className="about-manifesto-col">
            <p className="about-manifesto-lead">
              Software feels unforgettable when visual typography, motion physics, and backend
              correctness share one engineering standard.
            </p>
            <p>{personal.bio}</p>

            <dl className="about-spec-list">
              <div>
                <dt>Base</dt>
                <dd>Nanded, Maharashtra, India</dd>
              </div>
              <div>
                <dt>Collaboration</dt>
                <dd>Remote teams with US Eastern time overlap</dd>
              </div>
              <div>
                <dt>Core stack</dt>
                <dd>React 19, Next.js 16, TypeScript, FastAPI, PostgreSQL (pgvector), Cloud Run</dd>
              </div>
              <div>
                <dt>Motion &amp; 3D</dt>
                <dd>Three.js, custom WebGL2 shaders, GSAP ScrollTrigger, Framer Motion</dd>
              </div>
            </dl>

            <div className="about-cta-row">
              <a
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                className="button button-primary"
              >
                <span>View full résumé</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="education-atelier container" aria-labelledby="education-heading">
        <div className="atelier-section-head">
          <h2 id="education-heading">Academic foundation &amp; credentials.</h2>
          <GraduationCap size={26} strokeWidth={1.4} aria-hidden="true" />
        </div>

        <div className="education-ledger-grid">
          {education.degrees.map((degree) => (
            <article key={degree.id} className="degree-panel">
              <div className="degree-top">
                <h3>{degree.degree}</h3>
                <span className="num">{degree.period}</span>
              </div>
              <p className="degree-inst">
                {degree.institution}, {degree.location}
              </p>
              <p className="degree-desc">{degree.description}</p>
              <span className="degree-gpa num">CGPA {degree.gpa}</span>
            </article>
          ))}
        </div>

        <div className="cert-ledger">
          <h3>Selected coursework &amp; certifications</h3>
          <div className="cert-rows">
            {certifications.map((cert) => (
              <a
                key={cert.id}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="cert-row"
              >
                <Award size={16} aria-hidden="true" />
                <strong>{cert.title}</strong>
                <span>{cert.issuer}</span>
                <time dateTime={cert.date} className="num">
                  {cert.date}
                </time>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <ExperienceLedger />
      <ClosingAtelier />
    </>
  );
}
