import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check, Terminal, MapPin, Clock } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import TiltCard from '../motion/TiltCard';
import { MotionReveal } from '../motion/MotionReveal';

const Contact = () => {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <MotionReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-cyan-300 mb-3 border border-cyan-500/30">
              <Terminal size={14} />
              <span className="font-mono uppercase tracking-wider">PROJECT TENDER & DISPATCH</span>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Initiate Direct <br />
              <span className="gradient-text-accent">Communication</span>
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.2}>
            <p className="text-base text-slate-300 mt-4 max-w-xl mx-auto">
              Currently accepting commercial architecture contracts, senior full-stack roles, and enterprise AI engineering consultations.
            </p>
          </MotionReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <MotionReveal delay={0.2}>
              <TiltCard className="p-8 border border-white/10 flex flex-col justify-between h-full">
                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-4">
                    PRIMARY TRANSMISSION FREQUENCY
                  </span>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-2xl sm:text-3xl font-bold text-white hover:text-cyan-300 transition-colors flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-cyan-400"
                    >
                      <Mail size={28} className="text-cyan-400 shrink-0" />
                      <span className="underline decoration-1 underline-offset-4 decoration-white/20 group-hover:decoration-cyan-400">
                        {personal.email}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-slate-300 hover:text-white transition-all flex items-center gap-1.5 w-fit cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400 active:scale-95"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check size={14} className="text-emerald-400" />
                          <span className="text-emerald-400 font-semibold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-8">
                    Typical response latency is under 24 hours. For critical architecture reviews or urgent system deployments, please specify your project timeline in the message subject.
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-3">
                    VERIFIED SOCIAL NETWORKS
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {Object.entries(personal.social).map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs font-medium text-slate-300 hover:text-white transition-all flex items-center gap-1.5 group focus-visible:outline-2 focus-visible:outline-cyan-400 active:scale-95"
                      >
                        <span className="capitalize">{platform}</span>
                        <ArrowUpRight size={13} className="text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </MotionReveal>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <MotionReveal delay={0.3}>
              <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-4">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                  SYSTEM STATUS & TELEMETRY
                </span>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-emerald-300">
                      Available for immediate engagement
                    </span>
                    <span className="text-[11px] text-emerald-400/80">
                      Full-time, contract, or architecture consulting
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300">
                  <MapPin size={16} className="text-cyan-400 shrink-0" />
                  <span>{personal.location} (Remote ready worldwide)</span>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300">
                  <Clock size={16} className="text-indigo-400 shrink-0" />
                  <span>Timezone: IST (UTC+05:30)</span>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.4}>
              <div className="p-6 rounded-2xl glass-card border border-white/10 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 pointer-events-none" />
                <span className="text-xs font-mono text-cyan-300 uppercase tracking-widest block mb-1">
                  SECURITY & INTEGRITY ASSURANCE
                </span>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Every engagement is backed by formal NDA adherence, clean commit history, and automated CI/CD verification pipelines.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
