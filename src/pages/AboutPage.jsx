import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';
import ContactBanner from '../components/ContactBanner';
import Experience from '../components/sections/Experience';

export default function AboutPage() {
  return (
    <>
      <About />
      <Experience />
      <Skills showAboutLink={false} />
      <Education />
      <ContactBanner />
    </>
  );
}
