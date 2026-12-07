import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { caseFiles } from '../../data/caseFiles';
import { shareUrlFor, useCaseFile } from '../../hooks/useCaseFile';
import SystemTrace from '../SystemTrace';
import CopyButton from '../CopyButton';

const plate = `${import.meta.env.BASE_URL}assets/plates/darkroom`;
const featured = [11, 1, 2].map((id) => portfolioData.projects.find((project) => project.id === id));

// Darkroom chapter: architectural proof you can step through, not a paragraph of claims.
export default function SystemsChapter() {
  const [systemId, setSystemId] = useState(featured[0].id);
  const [step, setStep] = useState(1);
  const { hrefFor } = useCaseFile();
  const plateRef = useRef(null);
  const nearView = useInView(plateRef, { once: true, margin: '300px 0px' });
  const reduced = useReducedMotion();
  // ponytail: width read once per mount — phones keep the still (data + battery); no resize listener.
  const [wide] = useState(() => window.matchMedia('(min-width: 761px)').matches);
  const playLoop = nearView && wide && !reduced;
  const onScreen = useInView(plateRef);
  const videoRef = useRef(null);
  useEffect(() => {
    // Mounted once, but only decodes while visible (Firefox doesn't auto-pause offscreen video).
    const video = videoRef.current;
    if (!video) return;
    if (onScreen) video.play().catch(() => {});
    else video.pause();
  }, [onScreen, playLoop]);
  const project = featured.find((item) => item.id === systemId);
  const file = caseFiles[systemId];

  return (
    <section className="systems-chapter" aria-labelledby="systems-title">
      <div className="systems-plate" ref={plateRef} aria-hidden="true">
        <img
          src={`${plate}-plate.webp`}
          srcSet={`${plate}-plate-960.webp 960w, ${plate}-plate.webp 1920w`}
          sizes="100vw"
          alt=""
          width="1920"
          height="822"
          loading="lazy"
          decoding="async"
        />
        {playLoop && (
          <video
            ref={videoRef}
            className="systems-loop"
            src={`${plate}-loop.mp4`}
            autoPlay
            muted
            loop
            playsInline
            onPlaying={(event) => event.currentTarget.classList.add('is-playing')}
          />
        )}
      </div>
      <div className="container systems-inner">
        <header className="systems-head">
          <p className="eyebrow">(02) Architecture, traced</p>
          <h2 id="systems-title">
            Inspect the systems
            <br />
            underneath.
          </h2>
          <p>
            Pick a system and step through it stage by stage, using the arrow keys or a tap. Every
            stage links to its own shareable page.
          </p>
        </header>
        <div className="systems-switch" role="group" aria-label="Choose a system">
          {featured.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === systemId}
              onClick={() => {
                setSystemId(item.id);
                setStep(1);
              }}
            >
              <span>{caseFiles[item.id].short}</span>
              <small>{caseFiles[item.id].steps.length} stages</small>
            </button>
          ))}
        </div>
        <SystemTrace
          key={systemId}
          steps={file.steps}
          step={step}
          onStep={setStep}
          title={file.short}
          tone="darkroom"
        />
        <div className="systems-actions">
          <Link
            className="button button-primary"
            to={hrefFor(project, step)}
            state={{ caseFile: true }}
          >
            Open the full case file
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <CopyButton
            className="button button-ghost"
            text={shareUrlFor(project, step)}
            label="Copy link to this stage"
            done="Link copied"
          />
        </div>
      </div>
    </section>
  );
}
