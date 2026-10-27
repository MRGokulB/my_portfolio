import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolio';
import { Mail, ArrowUpRight, Copy, Check, Send } from 'lucide-react';

const Contact = () => {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="w-full bg-[var(--color-paper)] border-b border-[var(--color-rule)]">
      <div className="p-8 lg:p-12 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)]">
        <div className="flex items-center gap-3 text-xs text-[var(--color-muted)] mb-3">
          <span>Sheet 04</span>
          <span className="w-8 h-px bg-[var(--color-rule)]" />
          <span>Engineering Tender and Direct Transmission</span>
        </div>
        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-[var(--color-ink)] mb-4">
          Project Tender & <br />
          Technical Dispatch
        </h2>
        <p className="text-base text-[var(--color-muted)] max-w-2xl leading-relaxed">
          Open for full-stack engineering roles, systems architecture contracts, and enterprise AI platform consultations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--color-rule)]">
        <div className="lg:col-span-8 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-[var(--color-rule)] flex flex-col justify-between bg-[var(--color-paper)]">
          <div>
            <span className="text-xs text-[var(--color-muted)] block mb-4">
              Direct communication frequency
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-3 text-xl sm:text-3xl font-display font-bold uppercase tracking-tight text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:opacity-80"
              >
                <Mail size={28} className="text-[var(--color-accent)] shrink-0" />
                <span className="underline decoration-1 underline-offset-4 decoration-[var(--color-rule)]">
                  {personal.email}
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-[var(--color-rule)] text-xs text-[var(--color-ink-2)] bg-[var(--color-paper-2)] hover:bg-[var(--color-paper-3)] transition-colors cursor-pointer w-fit focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-[var(--color-ink-2)] leading-relaxed max-w-xl mb-8">
              Standard turnaround response within 24 hours. For critical infrastructure or immediate production engagements, include timeline and stack requirements in message subject.
            </p>
          </div>

          <div className="pt-8 border-t border-[var(--color-rule)]">
            <span className="text-xs text-[var(--color-muted)] block mb-4">
              Verified network channels
            </span>
            <div className="flex flex-wrap gap-4 sm:gap-6">
              {Object.entries(personal.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[var(--color-ink-2)] hover:text-[var(--color-ink)] transition-colors flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:opacity-80"
                >
                  <span className="capitalize">{platform}</span>
                  <ArrowUpRight size={14} className="text-[var(--color-accent)]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 p-8 lg:p-12 flex flex-col justify-between bg-[var(--color-paper-2)]">
          <div className="space-y-6">
            <div className="border border-[var(--color-rule)] p-5 bg-[var(--color-paper)]">
              <span className="text-xs text-[var(--color-muted)] block mb-1">Station coordinates</span>
              <span className="text-sm font-semibold text-[var(--color-ink)] block">
                {personal.location}
              </span>
              <span className="text-xs text-[var(--color-muted)] mt-1 block">
                Timezone: IST (UTC+05:30)
              </span>
            </div>

            <div className="border border-[var(--color-rule)] p-5 bg-[var(--color-paper)]">
              <span className="text-xs text-[var(--color-muted)] block mb-1">Contract availability</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 motion-safe:animate-pulse motion-reduce:animate-none" />
                <span className="text-sm font-semibold text-[var(--color-ink)]">
                  Available for immediate deployment
                </span>
              </div>
            </div>

            <div className="border-2 border-dashed border-[var(--color-rule)] p-5 bg-[var(--color-paper-3)] text-center">
              <span className="text-xs text-[var(--color-accent)] font-semibold block">
                Approved for execution
              </span>
              <span className="text-xs text-[var(--color-muted)] mt-1 block">
                Blueprint specification revision <span className="font-mono">04</span>
              </span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--color-rule-2)] text-xs text-[var(--color-muted)] flex justify-between items-center">
            <span>© {new Date().getFullYear()} {personal.name}</span>
            <span>Sheet <span className="font-mono">04/04</span></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
