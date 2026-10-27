import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check, MapPin } from 'lucide-react';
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
    <section id="contact" className="py-24 max-w-6xl mx-auto px-6 border-t border-white/[0.08]">
      <div className="mb-16">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
          DIRECT INQUIRY
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
          Let’s discuss your architecture or product roadmap.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 p-8 sm:p-10 rounded-xl bg-[#121316] border border-white/[0.08]">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-6">
            PRIMARY TRANSMISSION
          </span>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
            <a
              href={`mailto:${personal.email}`}
              className="text-2xl sm:text-3xl font-medium tracking-tight text-white hover:text-zinc-300 transition-colors flex items-center gap-3 group"
            >
              <Mail size={24} className="text-zinc-400 group-hover:text-white" />
              <span className="underline decoration-1 underline-offset-4 decoration-white/20 group-hover:decoration-white">
                {personal.email}
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-3 py-1.5 rounded border border-white/20 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/50 transition-all flex items-center gap-1.5 w-fit cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <p className="text-sm text-zinc-400 leading-relaxed mb-8 max-w-xl">
            Currently accepting proposals for contract systems architecture sprints, senior full-stack roles, and enterprise AI engineering consultations. Response time within 24 hours.
          </p>

          <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-6 text-xs font-mono">
            {Object.entries(personal.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="capitalize text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
              >
                <span>{platform}</span>
                <ArrowUpRight size={13} className="text-zinc-500" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-xl bg-[#121316] border border-white/[0.08]">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-3">
              STATION STATUS
            </span>

            <div className="flex items-center gap-2.5 text-xs text-zinc-300 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-medium text-white">Available for immediate hire</span>
            </div>
            <p className="text-xs text-zinc-500">
              Contract, full-time, or technical advisory.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#121316] border border-white/[0.08] text-xs font-mono text-zinc-400 space-y-2">
            <div className="flex justify-between">
              <span>LOCATION:</span>
              <span className="text-zinc-200">NANDED, INDIA</span>
            </div>
            <div className="flex justify-between">
              <span>TIMEZONE:</span>
              <span className="text-zinc-200">IST (UTC+05:30)</span>
            </div>
            <div className="flex justify-between">
              <span>REMOTE:</span>
              <span className="text-emerald-400">US OVERLAP READY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
