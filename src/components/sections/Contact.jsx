import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { Mail, ArrowUpRight } from 'lucide-react';
import { Magnetic } from '../ui/Magnetic';
import { HaikeiContours } from '../ui/HaikeiBackground';

export const Contact = () => {
  const { personal } = portfolioData;

  return (
    <section id="contact" className="w-full bg-background text-primary relative overflow-hidden">
      <div className="p-8 md:p-14 lg:p-16 border-b border-white/10 bg-surface/50 backdrop-blur-md relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-6 h-0.5 bg-accent" />
          <span className="text-xs font-semibold text-accent">
            Inquiries, consulting & engineering engagements
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[12vw] md:text-[7.5rem] leading-[0.88] font-black uppercase tracking-tight text-primary"
        >
          Let’s <span className="text-accent italic font-normal">Build</span> <br />
          Next.
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/10 bg-surface/80 relative z-10">
        <div className="md:col-span-8 p-8 md:p-14 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between min-h-[40vh] relative overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}assets/haikei-scatter-matrix.svg`}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none -z-10"
          />

          <div>
            <span className="text-xs font-semibold text-secondary block mb-6">
              Direct connection
            </span>

            <Magnetic strength={0.3}>
              <a
                href={`mailto:${personal.email}`}
                className="group inline-flex items-center gap-4 text-2xl md:text-4xl lg:text-5xl font-serif font-bold text-primary hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent text-background flex items-center justify-center shrink-0">
                  <Mail strokeWidth={2} size={24} />
                </div>
                <span className="underline decoration-1 underline-offset-8 decoration-white/20 group-hover:decoration-accent transition-colors">
                  {personal.email}
                </span>
              </a>
            </Magnetic>
          </div>

          <div className="flex flex-wrap gap-4 mt-12 pt-8 border-t border-white/5">
            {Object.entries(personal.social).map(([platform, url]) => (
              <Magnetic key={platform} strength={0.4}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full border border-white/15 bg-surface text-secondary hover:text-primary hover:bg-white/10 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-accent active:scale-95"
                >
                  <span className="capitalize">{platform}</span>
                  <ArrowUpRight strokeWidth={2} size={14} className="text-accent" />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 p-8 md:p-14 flex flex-col justify-between items-start md:items-end text-left md:text-right text-xs font-medium text-secondary bg-surface/60">
          <div className="space-y-4">
            <div>
              <span className="text-muted block text-[11px]">Location</span>
              <span className="text-primary font-bold text-sm block mt-0.5">{personal.location.split('|')[0]}</span>
            </div>
            <div>
              <span className="text-muted block text-[11px]">Availability</span>
              <span className="text-emerald-400 font-bold text-sm block mt-0.5">Open for architecture & consulting</span>
            </div>
          </div>

          <div className="mt-16 md:mt-0 space-y-2">
            <div className="text-muted">© {new Date().getFullYear()} {personal.name}</div>
            <div className="text-xs px-3 py-1 rounded-full border border-white/15 bg-surface text-primary w-fit md:ml-auto font-medium">
              Aesthetic Engineering
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
