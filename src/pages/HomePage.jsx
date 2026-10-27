import React from 'react';
import Hero from '../components/sections/Hero';
import BentoShowcase from '../components/sections/BentoShowcase';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';
import Contact from '../components/sections/Contact';

const HomePage = () => {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <BentoShowcase />
      <Projects />
      <Experience />
      <About />
      <Skills />
      <Education />
      <Contact />
    </div>
  );
};

export default HomePage;
