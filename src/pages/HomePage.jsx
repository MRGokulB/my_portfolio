import Hero from '../components/sections/Hero';
import Introduction from '../components/sections/Introduction';
import Projects from '../components/sections/Projects';
import AboutPreview from '../components/sections/AboutPreview';
import ListeningRoom from '../components/sections/ListeningRoom';
import Experience from '../components/sections/Experience';
import ContactBanner from '../components/ContactBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <Introduction />
      <ListeningRoom />
      <AboutPreview />
      <Experience />
      <ContactBanner />
    </>
  );
}
