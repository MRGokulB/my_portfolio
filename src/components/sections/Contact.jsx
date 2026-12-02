import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export default function Contact() {
  const { personal } = portfolioData;
  const [copyStatus, setCopyStatus] = useState('');
  const timer = useRef();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Copy unavailable. Use the email link directly.');
    }
    timer.current = window.setTimeout(() => setCopyStatus(''), 5000);
  }

  function composeEmail(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Portfolio enquiry: ${data.get('projectType')}`;
    const body = `Hi Gangaprasad,\n\n${data.get('message')}\n\nFrom: ${data.get('name')}\nReply to: ${data.get('email')}`;
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="contact-atelier container" aria-labelledby="contact-heading">
      <header className="atelier-page-head">
        <div className="atelier-head-main">
          <h1 id="contact-heading">Let’s build something worth using.</h1>
          <p className="atelier-head-lead">
            A product interface, an AI pipeline, or a role on your team.
          </p>
        </div>
        <span className="atelier-head-meta">Open to full-time &amp; select commissions</span>
      </header>

      <div className="contact-desk-grid">
        <div className="contact-desk-info">
          <div className="contact-card-plate">
            <span className="contact-plate-label">Direct email</span>
            <a href={`mailto:${personal.email}`} className="contact-email-big">
              <span>{personal.email}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
            <div className="contact-copy-row">
              <button type="button" className="button button-quiet" onClick={copyEmail}>
                {copyStatus === 'Email address copied.' ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                <span>Copy address</span>
              </button>
              <p className="copy-status" role="status">
                {copyStatus}
              </p>
            </div>
          </div>

          <div className="contact-meta-block">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <strong>Nanded, Maharashtra, India</strong>
              <span>Working remotely with US Eastern time overlap.</span>
            </div>
          </div>

          <div className="contact-external-links">
            <a href={personal.social.github} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={personal.social.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <form className="contact-composer" onSubmit={composeEmail}>
          <h2>Prepare a correspondence draft</h2>
          <div className="composer-row">
            <label>
              Your name
              <input
                name="name"
                placeholder="Your full name"
                autoComplete="name"
                required
                maxLength={100}
              />
            </label>
            <label>
              Email address
              <input
                type="email"
                name="email"
                placeholder="you@company.com"
                autoComplete="email"
                required
                maxLength={200}
              />
            </label>
          </div>
          <label>
            What brings you here?
            <select name="projectType" defaultValue="A new project">
              <option>A new project</option>
              <option>A role or collaboration</option>
              <option>A technical conversation</option>
              <option>Just saying hello</option>
            </select>
          </label>
          <label>
            Project or role context
            <textarea
              name="message"
              rows={5}
              placeholder="Share what you are building, constraints, or timeline…"
              required
              maxLength={2000}
            />
          </label>
          <button type="submit" className="button button-primary">
            <Mail size={16} aria-hidden="true" />
            <span>Open draft in email app</span>
          </button>
          <p className="composer-note">
            Nothing is transmitted automatically; this prepares a pre-filled draft in your email
            client for review before sending.
          </p>
        </form>
      </div>
    </section>
  );
}
