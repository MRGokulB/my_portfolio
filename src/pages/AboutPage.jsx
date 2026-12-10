import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import BuildStack from '../components/visuals/BuildStack';
import Education from '../components/sections/Education';
import ContactBanner from '../components/ContactBanner';

export default function AboutPage() {
  return (
    <>
      <About />
      <section className="container about-stack" aria-label="Explore my engineering work by layer">
        <BuildStack />
      </section>
      <Skills showAboutLink={false} />
      <Education />
      <ContactBanner />
    </>
  );
}
