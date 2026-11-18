import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Download, MapPin } from "lucide-react";
import {
  archiveIdentity,
  archiveCareer,
  archiveEducation,
} from "../../data/archivePortfolio";

export default function ArchiveAbout() {
  return (
    <article className="archive-page about-page cinema-inner">
      <header className="about-header">
        <div className="about-header-register">
          <span>Profile / Nanded, India</span>
        </div>
        <h1 className="about-title">Behind the <em>frame.</em></h1>
      </header>

      <section
        className="about-intro-grid"
        aria-label="Personal overview and portrait"
      >
        <div className="about-letter-pane">
          <p className="about-lead">
            I’m Gangaprasad Boddawar. I build the part of a product you can
            touch, and the systems you don’t see.
          </p>
          <p className="about-body-text">
            At <Link to="/works/enclavia">Enclavia</Link> that means working
            across React interfaces, AI services and cloud delivery. In
            <Link to="/works/javascript-universe"> JavaScript Universe</Link>,
            it means making something as abstract as a memory allocation visible.
          </p>
          <p className="about-body-text">
            I live in Nanded, Maharashtra. A project close to home is
            <Link to="/works/mane-mess"> Mane Mess</Link>: meal subscriptions,
            multilingual support and a QR code for the daily tiffin.
          </p>
          <div className="about-actions">
            <a
              href={archiveIdentity.resume}
              target="_blank"
              rel="noreferrer"
              className="archive-button"
            >
              Download résumé <Download size={18} aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="archive-button archive-button-outline"
            >
              Start a conversation <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside
          className="about-portrait-pane"
          aria-label="Portrait and location"
        >
          <figure className="about-portrait-figure">
            <div className="cinema-profile-mask">
            <img
              src={archiveIdentity.portrait}
              srcSet={[448,672,896].map(width => `${import.meta.env.BASE_URL}assets/cinema/portrait-${width}.webp ${width}w`).join(", ")}
              sizes="(max-width: 768px) min(90vw, 432px), (max-width: 1660px) 38vw, 600px"
              alt="Gangaprasad Boddawar"
              className="about-portrait-img"
              loading="eager"
            />
            <span aria-hidden="true">GB — PORTRAIT</span>
            </div>
            <figcaption className="about-portrait-caption">
              <strong>{archiveIdentity.name}</strong>
              <span>{archiveIdentity.role}</span>
              <span className="about-caption-location">
                <MapPin size={14} aria-hidden="true" /> Nanded, Maharashtra,
                India
              </span>
            </figcaption>
          </figure>
        </aside>
      </section>

      <section className="about-section" aria-labelledby="about-career-heading">
        <div className="about-section-header">
          <span className="about-section-idx">01</span>
          <div>
            <h2 id="about-career-heading">Working history.</h2>
            <p className="about-section-sub">
              Product engineering and independent client work.
            </p>
          </div>
        </div>

        <ol className="about-career-list">
          {archiveCareer.map((role) => (
            <li key={role.id} className="about-career-item">
              <div className="about-career-meta">
                <span className="about-career-period">{role.period}</span>
                <div className="about-career-company-wrap">
                  <h3 className="about-career-company">{role.company}</h3>
                  {role.url && (
                    <a
                      href={role.url}
                      target="_blank"
                      rel="noreferrer"
                      className="about-career-link"
                    >
                      {role.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}{" "}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
              <div className="about-career-body">
                <h4 className="about-career-position">{role.position}</h4>
                <p className="about-career-desc">{role.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section" aria-labelledby="about-edu-heading">
        <div className="about-section-header">
          <span className="about-section-idx">02</span>
          <div>
            <h2 id="about-edu-heading">Study notes.</h2>
            <p className="about-section-sub">
              Computer applications, followed by continued learning.
            </p>
          </div>
        </div>

        <div className="about-edu-grid">
          <div className="about-degrees-col">
            <h3 className="about-subheading">University degrees</h3>
            <ol className="about-edu-list">
              {archiveEducation.degrees.map((deg) => (
                <li key={deg.id} className="about-edu-item">
                  <div className="about-edu-head">
                    <h4>{deg.degree}</h4>
                    <span className="about-edu-period">{deg.period}</span>
                  </div>
                  <strong className="about-edu-institution">
                    {deg.institution}
                  </strong>
                  <span className="about-edu-loc">{deg.location}</span>
                  <p className="about-edu-desc">{deg.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="about-learning-col">
            <h3 className="about-subheading">Focused technical learning</h3>
            <ol className="about-learning-list">
              {archiveEducation.additionalLearning.map((item, idx) => (
                <li key={idx} className="about-learning-item">
                  <h4>{item.title}</h4>
                  <div className="about-learning-meta">
                    <span>{item.platform}</span>
                    <span className="about-learning-year">{item.year}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="about-closing-band">
        <div className="about-closing-inner">
          <div>
            <h3>Open for roles and technical collaboration.</h3>
            <p>
              Direct communication, clear engineering choices, and reliable
              execution.
            </p>
          </div>
          <Link to="/contact" className="archive-button">
            Reach out directly <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
