import React from 'react';
import GlobalSpatialCanvas from '../components/3d/GlobalSpatialCanvas';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import DesignSystemShowcase from '../components/sections/DesignSystemShowcase';
import Experience from '../components/sections/Experience';
import Contact from '../components/sections/Contact';

const HomePage = () => {
  return (
    <div className="relative flex flex-col w-full">
      <GlobalSpatialCanvas />
      <Hero />
      <Projects />
      <DesignSystemShowcase />
      <Experience />
      <Contact />
    </div>
  );
};

export default HomePage;
