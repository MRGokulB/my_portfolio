import React from 'react';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';
import Contact from '../components/sections/Contact';

const HomePage = () => {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Projects />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </div>
  );
};

export default HomePage;
