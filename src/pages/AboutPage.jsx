import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';
import Experience from '../components/sections/Experience';
import ContactBanner from '../components/ContactBanner';
import '../styles/inner-v5.css';

export default function AboutPage() {
  return (
    <>
      <About />
      <Skills showAboutLink={false} />
      <Experience />
      <Education />
      <ContactBanner />
    </>
  );
}
