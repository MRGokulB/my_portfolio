import React from 'react';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import DesignSystemShowcase from '../components/sections/DesignSystemShowcase';
import Experience from '../components/sections/Experience';

const HomePage = () => {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Projects />
      <DesignSystemShowcase />
      <Experience />
    </div>
  );
};

export default HomePage;
