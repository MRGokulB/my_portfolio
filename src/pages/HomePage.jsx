import Hero from '../components/sections/Hero';
import Introduction from '../components/sections/Introduction';
import RecruiterBrief from '../components/sections/RecruiterBrief';
import Projects from '../components/sections/Projects';
import AboutPreview from '../components/sections/AboutPreview';
import Experience from '../components/sections/Experience';
import ContactBanner from '../components/ContactBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <RecruiterBrief />
      <Projects />
      <Introduction />
      <AboutPreview />
      <Experience />
      <ContactBanner />
    </>
  );
}
