import React from 'react';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Contact from '../components/sections/Contact';

const HomePage = () => {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
};

export default HomePage;
