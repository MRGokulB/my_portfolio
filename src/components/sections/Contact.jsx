import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check, MapPin, Radio } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const Contact = () => {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-28 px-6 sm:px-10 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 pb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#d4ff32] mb-3">
            <span>[ 06 / TRANSMISSION ]</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase font-editorial tracking-tight text-white">
            INITIATE <span className="text-[#d4ff32]">COMMUNICATION</span>
          </h2>
        </div>
        <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
          STANDBY FOR TECHNICAL CONTRACTS & PRINCIPAL ROLES
        </div>
      </div>

      <div className="mb-20">
        <h3 className="text-4xl sm:text-7xl lg:text-[6.5rem] font-extrabold font-editorial uppercase tracking-tighter leading-[0.95] text-white max-w-5xl">
          LET'S BUILD <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-400 to-zinc-700">
            SOMETHING
          </span> <br />
          <span className="text-[#d4ff32]">REMARKABLE.</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
        <div className="lg:col-span-8 p-8 sm:p-12 rounded-2xl border border-white/10 editorial-card flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-6">
              DIRECT FREQUENCY DISPATCH
            </span>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
              <a
                href={`mailto:${personal.email}`}
                className="text-2xl sm:text-4xl font-extrabold font-editorial uppercase text-white hover:text-[#d4ff32] transition-colors flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#d4ff32]"
              >
                <Mail size={32} className="text-[#d4ff32] shrink-0" />
                <span className="underline decoration-1 underline-offset-8 decoration-white/30 group-hover:decoration-[#d4ff32]">
                  {personal.email}
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-4 py-2 rounded-full border border-white/20 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white hover:border-[#d4ff32] transition-all flex items-center gap-2 w-fit cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4ff32]"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-[#d4ff32]" />
                    <span className="text-[#d4ff32] font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-zinc-300 max-w-xl leading-relaxed mb-8">
              Average response latency is within 24 hours. Open to full-time architecture leadership, high-impact contract sprints, and enterprise generative AI engineering.
            </p>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-wrap gap-4">
            {Object.entries(personal.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full border border-white/10 hover:border-[#d4ff32] text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white transition-all flex items-center gap-1.5 group"
              >
                <span>{platform}</span>
                <ArrowUpRight size={13} className="text-[#d4ff32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="p-8 rounded-2xl border border-white/10 editorial-card space-y-4">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">
              STATION STATUS
            </span>

            <div className="flex items-center gap-3 p-3 rounded-xl border border-[#d4ff32]/30 bg-[#d4ff32]/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4ff32] animate-pulse" />
              <div className="flex flex-col">
                <span className="text-xs font-bold font-mono text-[#d4ff32]">
                  AVAILABLE FOR CONTRACTS
                </span>
                <span className="text-[11px] text-zinc-400">
                  Global remote / US overlap ready
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-zinc-300 pt-2">
              <MapPin size={16} className="text-[#d4ff32] shrink-0" />
              <span>{personal.location}</span>
            </div>
          </div>

          <div className="p-8 rounded-2xl border border-white/10 editorial-card text-center">
            <span className="text-xs font-mono text-[#d4ff32] uppercase tracking-widest block mb-2">
              CODE & ARCHITECTURAL ETHICS
            </span>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Every deliverable is backed by comprehensive TypeScript types, parameterized queries, and production telemetry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
