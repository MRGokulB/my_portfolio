import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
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
    <section id="contact" className="py-24 max-w-6xl mx-auto px-6 border-t border-indigo-500/15">
      <div className="mb-16">
        <span className="text-xs font-mono text-rose-400 uppercase tracking-widest block mb-2 font-medium">
          DIRECT INQUIRY
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
          Let’s discuss your architecture or{' '}
          <span className="bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
            product roadmap
          </span>
          .
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-[#0e1428] via-[#101734] to-[#080b14] border border-indigo-500/25 shadow-2xl backdrop-blur-xl">
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-6 font-medium">
            PRIMARY TRANSMISSION
          </span>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
            <a
              href={`mailto:${personal.email}`}
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white hover:text-indigo-200 transition-colors flex items-center gap-3 group"
            >
              <div className="p-2.5 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-300">
                <Mail size={22} />
              </div>
              <span className="bg-gradient-to-r from-violet-300 via-pink-300 to-amber-200 bg-clip-text text-transparent underline decoration-1 underline-offset-4 decoration-indigo-400/40">
                {personal.email}
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-3.5 py-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-xs font-mono text-indigo-200 hover:text-white hover:border-violet-400 transition-all flex items-center gap-1.5 w-fit cursor-pointer shadow-sm"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-400" />
                  <span className="text-emerald-300 font-medium">Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed mb-8 max-w-xl font-normal">
            Currently accepting proposals for contract systems architecture sprints, senior full-stack roles, and enterprise AI engineering consultations. Response time within 24 hours.
          </p>

          <div className="pt-6 border-t border-indigo-500/15 flex flex-wrap gap-6 text-xs font-mono">
            {Object.entries(personal.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="capitalize text-slate-300 hover:text-violet-300 transition-colors flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/30"
              >
                <span>{platform}</span>
                <ArrowUpRight size={13} className="text-indigo-400" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0e1428] to-[#080b14] border border-emerald-500/30 shadow-xl">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-3 font-medium">
              STATION STATUS
            </span>

            <div className="flex items-center gap-2.5 text-xs text-slate-200 mb-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_#10b981]" />
              </span>
              <span className="font-semibold text-white">Available for immediate hire</span>
            </div>
            <p className="text-xs text-slate-400">
              Contract, full-time, or technical advisory.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e1428] border border-indigo-500/20 text-xs font-mono text-slate-300 space-y-2.5 shadow-lg">
            <div className="flex justify-between items-center py-1 border-b border-indigo-500/10">
              <span className="text-indigo-300/70">LOCATION:</span>
              <span className="text-white font-medium">NANDED, INDIA</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-indigo-500/10">
              <span className="text-indigo-300/70">TIMEZONE:</span>
              <span className="text-white font-medium">IST (UTC+05:30)</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-indigo-300/70">REMOTE:</span>
              <span className="text-emerald-400 font-semibold">US OVERLAP READY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
