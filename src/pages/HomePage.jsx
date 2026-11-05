import React from 'react';
import ArchitecturalAtmosphere from '../components/ui/ArchitecturalAtmosphere';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import DesignSystemShowcase from '../components/sections/DesignSystemShowcase';
import Experience from '../components/sections/Experience';
import Contact from '../components/sections/Contact';

const HomePage = () => {
  return (
    <div className="relative flex flex-col w-full">
      <ArchitecturalAtmosphere />
      <Hero />
      <Projects />
      <DesignSystemShowcase />
      <Experience />
      <Contact />
    </div>
  );
};

export default HomePage;
