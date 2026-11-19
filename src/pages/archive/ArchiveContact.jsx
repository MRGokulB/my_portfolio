import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Copy,
  Check,
  Github,
  Linkedin,
  Download,
  MapPin,
} from "lucide-react";
import { archiveIdentity } from "../../data/archivePortfolio";
const [emailName, emailDomain] = archiveIdentity.email.split("@");

export default function ArchiveContact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("A role or collaboration");
  const [message, setMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const [draftStatus, setDraftStatus] = useState("");
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    try {
      await navigator.clipboard.writeText(archiveIdentity.email);
      setCopyStatus("Email address copied to clipboard.");
    } catch {
      setCopyStatus("Copy failed. Please manually select the email address.");
    }
    timerRef.current = window.setTimeout(() => {
      setCopyStatus("");
    }, 4000);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const subject = `Portfolio enquiry: ${projectType}`;
    const body = `Hi Gangaprasad,\n\n${message}\n\nFrom: ${name}\nReply to: ${email}`;
    if (e.nativeEvent.submitter?.value === "copy") {
      try {
        await navigator.clipboard.writeText(`To: ${archiveIdentity.email}\nSubject: ${subject}\n\n${body}`);
        setDraftStatus("Draft copied. Paste it into your email app to send.");
      } catch {
        setDraftStatus("Clipboard unavailable. Use Open email draft, or select and copy your message.");
      }
      return;
    }
    setDraftStatus("");
    const mailtoUrl = `mailto:${archiveIdentity.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  }

  return (
    <section className="archive-page contact-page cinema-inner optic-page optic-contact">
      <header className="contact-header">
        <div className="contact-header-register">
          <span>Contact / Direct</span>
          <span>Nanded, India</span>
        </div>
        <div className="cinema-inner-head">
          <h1 className="contact-title">Let’s talk<span className="optic-period">.</span></h1>
          <p>Hiring for a team? Send the role and a little about the problem you’re working on. I also welcome questions about the projects here.</p>
        </div>
      </header>

      <div className="contact-sheet-grid">
        <div className="contact-details-col">
          <div className="contact-email-card">
            <div className="cinema-note-head"><span className="contact-card-label">Email Gangaprasad</span><span className="optic-connection" aria-hidden="true">↗</span></div>
            <a
              href={`mailto:${archiveIdentity.email}`}
              className="contact-email-link"
            >
              <span>
                {emailName}
                <wbr />@{emailDomain}
              </span>
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
            <div className="contact-copy-row">
              <button
                type="button"
                className="contact-copy-button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
              >
                {copyStatus === "Email address copied to clipboard." ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                <span>Copy email address</span>
              </button>
              {copyStatus && (
                <p
                  className="contact-copy-status"
                  role="status"
                  aria-live="polite"
                >
                  {copyStatus}
                </p>
              )}
            </div>
          </div>

          <div className="contact-location-card">
            <div className="contact-loc-icon" aria-hidden="true">
              <MapPin size={20} />
            </div>
            <div>
              <strong>Nanded, Maharashtra, India</strong>
              <p>Remote collaboration, including US Eastern overlap.</p>
            </div>
          </div>

          <div className="contact-channels-group">
            <span className="contact-card-label">Find me elsewhere</span>
            <ul className="contact-channels-list">
              <li>
                <a
                  href={archiveIdentity.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-link"
                >
                  <Github size={18} aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={archiveIdentity.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-link"
                >
                  <Linkedin size={18} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={archiveIdentity.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-link"
                >
                  <Download size={18} aria-hidden="true" />
                  <span>Read résumé</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="contact-form-col">
          <form className="contact-form" onSubmit={handleSubmit} onChange={() => setDraftStatus("")}>
            <div className="contact-form-intro">
              <h2>Compose a note.</h2>
              <span>Open a draft in your email app, or copy it to use in webmail.</span>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                maxLength={100}
                placeholder="Full name or company"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={200}
                placeholder="name@organization.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-project-type">
                What brings you here?
              </label>
              <select
                id="contact-project-type"
                name="projectType"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
              >
                <option value="A role or collaboration">
                  A role or collaboration
                </option>
                <option value="Full-stack web platform">
                  Full-stack web platform
                </option>
                <option value="AI systems & LLM engineering">
                  AI systems & LLM engineering
                </option>
                <option value="Technical consultation">
                  Technical consultation
                </option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                maxLength={2000}
                rows={6}
                placeholder="Describe your project, role scope, timeline, or engineering goals..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="contact-submit-row">
              <button
                type="submit"
                className="archive-button contact-submit-btn"
              >
                Open email draft <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <button type="submit" value="copy" className="contact-copy-button">
                <Copy size={16} aria-hidden="true" /> Copy draft
              </button>
            </div>
            <p role="status" className="contact-submit-note">{draftStatus}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
