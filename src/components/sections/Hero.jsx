import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';

const Hero = () => {
  const { personal } = portfolioData;
  const firstName = personal.name.split(' ')[0].toUpperCase();
  const lastName = personal.name.split(' ').slice(1).join(' ').toUpperCase();

  return (
    <section id="hero" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[75vh] border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
        <div className="lg:col-span-8 border-r border-[var(--color-rule)] p-8 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="text-xs text-[var(--color-muted)] mb-4 font-medium">
              Plate 01: Elevation and structural intent
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[11vw] lg:text-[7.2rem] font-bold leading-[0.98] tracking-tight uppercase font-display text-[var(--color-ink)]"
            >
              {firstName} <br />
              <span className="text-[var(--color-paper)] bg-[var(--color-ink)] px-3 inline-block">{lastName}</span> <br />
              Architect
            </motion.h1>
          </div>

          <div className="mt-12 space-y-6">
            <div className="blueprint-dim max-w-xl my-4" />
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 max-w-xl text-xs text-[var(--color-muted)]">
              <div>
                <span>Designation: </span>
                <span className="text-[var(--color-ink)] font-medium">{personal.title}</span>
              </div>
              <div>
                <span>Experience: </span>
                <span className="text-[var(--color-ink)]"><span className="font-mono">5+</span> years</span>
              </div>
              <div>
                <span>Availability: </span>
                <span className="text-[var(--color-ink)] font-medium">Immediate</span>
              </div>
            </div>

            <p className="max-w-xl text-lg font-normal leading-relaxed text-[var(--color-ink-2)]">
              {personal.tagline}
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 p-8 lg:p-12 flex flex-col justify-between bg-[var(--color-paper-2)]">
          <div className="blueprint-fig aspect-square w-full relative overflow-hidden bg-[var(--color-paper-3)]">
            <img
              src={`${import.meta.env.BASE_URL}profile.jpg`}
              alt="Architect portrait"
              className="w-full h-full object-cover filter contrast-125 brightness-95 grayscale hover:grayscale-0 transition-[filter] duration-500"
            />
            <div className="absolute bottom-3 left-3 bg-[var(--color-paper-3)]/90 border border-[var(--color-rule)] px-2.5 py-1 text-xs text-[var(--color-ink)] z-10">
              Fig. 01: Elevation
            </div>
          </div>

          <div className="border border-[var(--color-rule)] p-4 mt-6 text-xs text-[var(--color-muted)] space-y-2 bg-[var(--color-paper-3)]">
            <div className="flex justify-between border-b border-[var(--color-rule-2)] pb-1.5">
              <span>Primary focus</span>
              <span className="text-[var(--color-ink)] font-medium">Full stack and AI</span>
            </div>
            <div className="flex justify-between border-b border-[var(--color-rule-2)] pb-1.5">
              <span>Runtime core</span>
              <span className="text-[var(--color-ink)] font-medium">React, Next.js, Node.js</span>
            </div>
            <div className="flex justify-between">
              <span>Database layer</span>
              <span className="text-[var(--color-ink)] font-medium">PostgreSQL, Supabase</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--color-rule)]">
        <div className="p-8 border-b md:border-b-0 md:border-r border-[var(--color-rule)] bg-[var(--color-paper-2)] flex flex-col justify-between h-72">
          <span className="text-xs text-[var(--color-muted)] font-medium">
            Specification 01: Foundations
          </span>
          <p className="text-xl font-medium leading-snug text-[var(--color-ink)]">
            Typed contracts and resilient architectures engineered for zero runtime regression.
          </p>
          <span className="text-xs text-[var(--color-muted)]">
            Section: ARCH-01
          </span>
        </div>

        <div className="p-8 border-b md:border-b-0 md:border-r border-[var(--color-rule)] bg-[var(--color-paper)] flex flex-col justify-between h-72">
          <span className="text-xs text-[var(--color-muted)] font-medium">
            Specification 02: Intelligence
          </span>
          <p className="text-xl font-medium leading-snug text-[var(--color-ink)]">
            Multi-agent systems, grounded retrieval pipelines, and explainable financial review layers.
          </p>
          <span className="text-xs text-[var(--color-muted)]">
            Section: AI-02
          </span>
        </div>

        <div className="p-8 bg-[var(--color-paper-3)] flex flex-col justify-between h-72">
          <span className="text-xs text-[var(--color-muted)] font-medium">
            Specification 03: Delivery
          </span>
          <p className="text-xl font-medium leading-snug text-[var(--color-ink)]">
            Production deployments on cloud infrastructure with automated quality and security gates.
          </p>
          <span className="text-xs text-[var(--color-muted)]">
            Section: OPS-03
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
