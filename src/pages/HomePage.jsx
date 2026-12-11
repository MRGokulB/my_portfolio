import Hero from '../components/sections/Hero';
import EnclaviaChapter from '../components/sections/EnclaviaChapter';
import CaptureDesk from '../components/sections/CaptureDesk';
import UniversePair from '../components/sections/UniversePair';
import MoreWork from '../components/sections/MoreWork';
import AboutPreview from '../components/sections/AboutPreview';
import Experience from '../components/sections/Experience';
import ContactBanner from '../components/ContactBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <EnclaviaChapter />
      <CaptureDesk />
      <UniversePair />
      <MoreWork />
      <AboutPreview />
      <Experience />
      <ContactBanner />
    </>
  );
}
