import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { records } from '../../data/projectRecords';
import { ProposalEngineBeneath } from '../loupe/Drawings';

const steps = records[11].steps;
const DECISION =
  'Don’t make the web request wait. Long-running work moves onto a durable queue, so processing can continue beyond the request.';

// The one technical decision on Home: the capture desk's four recorded steps.
// Keyboard: a tablist with roving focus (arrows, Home, End); modified keys are
// left alone so Alt+Arrow still means Back.
export default function CaptureDesk() {
  const { pathname } = useLocation();
  const [index, setIndex] = useState(2);
  const tabs = useRef([]);
  const [key, title, input, output, note] = steps[index];

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const last = steps.length - 1;
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const wrapped = next > last ? 0 : next < 0 ? last : next;
    setIndex(wrapped);
    tabs.current[wrapped]?.focus();
  }

  return (
    <section className="capture-desk container section" aria-labelledby="capture-title">
      <div className="capture-head">
        <h2 id="capture-title">One requirement, all the way through.</h2>
        <p>
          The capture desk I built at Enclavia turns a solicitation into a checked proposal and a
          reproducible PDF. The engine is private, so this is its recorded sequence, drawn rather
          than screenshotted.
        </p>
      </div>
      <div className="capture-body">
        <div className="capture-tabs" role="tablist" aria-label="Capture desk steps" onKeyDown={onKeyDown}>
          {steps.map(([stepKey, stepTitle, stepIn, stepOut], i) => (
            <button
              key={stepKey}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={'capture-tab-' + stepKey}
              aria-selected={i === index}
              aria-controls="capture-panel"
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
            >
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <strong>{stepTitle}</strong>
              <span className="capture-tab-io">
                {stepIn} → {stepOut}
              </span>
            </button>
          ))}
        </div>
        <div
          className="capture-panel"
          id="capture-panel"
          role="tabpanel"
          aria-labelledby={'capture-tab-' + key}
          data-active={key}
        >
          <div className="capture-drawing">
            <ProposalEngineBeneath />
          </div>
          <div className="capture-copy">
            <p className="capture-count">
              Step {index + 1} of {steps.length}
            </p>
            <h3>{title}</h3>
            <p className="capture-io">
              {input} <span aria-hidden="true">→</span>
              <span className="sr-only"> becomes </span> {output}
            </p>
            <p>{note}</p>
            {key === 'queue' && (
              <p className="capture-decision">
                <strong>The decision.</strong> {DECISION}
              </p>
            )}
            <Link
              className="capture-link"
              to={{ pathname, search: '?project=proposal-engine&step=' + key }}
              state={{ inspection: true }}
            >
              Open this step in the case file <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
