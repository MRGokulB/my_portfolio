import { useRef, useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useInView } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { caseFiles, layerLabels } from '../../data/caseFiles';
import { shareUrlFor, useCaseFile } from '../../hooks/useCaseFile';
import CopyButton from '../CopyButton';

const SYSTEMS = [11, 1, 2].map((id) => portfolioData.projects.find((project) => project.id === id));
const LANES = ['interface', 'intelligence', 'infrastructure'];
const pad = (n) => String(n).padStart(2, '0');

const narrowQuery = '(max-width: 760px)';
const subscribe = (onChange) => {
  const media = window.matchMedia(narrowQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};
const useNarrow = () => useSyncExternalStore(subscribe, () => window.matchMedia(narrowQuery).matches);

// Transit-map geometry. Desktop: horizontal lines, stops left→right. Phones: three narrow vertical
// tracks with a timetable column of labels. Interchanges are steep diagonals at the midpoint
// between stops so they never cross a label.
function routeMap(steps, narrow) {
  const n = steps.length;
  const lane = (step) => LANES.indexOf(step.layer);
  let W;
  let H;
  let stops;
  let tracks;
  let leaders = [];
  if (!narrow) {
    const laneY = [70, 170, 270];
    const [x0, x1] = [250, 950];
    W = 1000;
    H = 340;
    stops = steps.map((step, i) => ({
      ...step,
      x: n > 1 ? x0 + (i * (x1 - x0)) / (n - 1) : (x0 + x1) / 2,
      y: laneY[lane(step)],
    }));
    stops.forEach((stop, i) => {
      const here = lane(stop);
      const near = [steps[i - 1], steps[i + 1]].filter(Boolean).map(lane);
      // Label sits on the side the route never turns towards.
      stop.side = here === 0 ? 'above' : here === 2 ? 'below' : near.some((l) => l < here) ? 'below' : 'above';
    });
    tracks = laneY.map((y) => `M${x0 - 60} ${y}H${W}`);
  } else {
    const laneX = [22, 58, 94];
    const [y0, gap] = [28, 76];
    W = 330;
    H = y0 * 2 + (n - 1) * gap;
    stops = steps.map((step, i) => ({ ...step, x: laneX[lane(step)], y: y0 + i * gap, side: 'right' }));
    tracks = laneX.map((x) => `M${x} 0V${H}`);
    leaders = stops.map((stop) => `M${stop.x + 11} ${stop.y}H${118}`);
  }

  let d = `M${stops[0].x} ${stops[0].y}`;
  let length = 0;
  const at = [0];
  for (let i = 1; i < n; i += 1) {
    const [a, b] = [stops[i - 1], stops[i]];
    if (!narrow) {
      const dy = b.y - a.y;
      const span = Math.abs(dy) * 0.35;
      const mid = (a.x + b.x) / 2;
      d += dy === 0 ? `H${b.x}` : `H${mid - span / 2}L${mid + span / 2} ${b.y}H${b.x}`;
      length += b.x - a.x - span + Math.hypot(span, dy);
    } else {
      const dx = b.x - a.x;
      const span = Math.abs(dx) * 0.6;
      const mid = (a.y + b.y) / 2;
      d += dx === 0 ? `V${b.y}` : `V${mid - span / 2}L${b.x} ${mid + span / 2}V${b.y}`;
      length += b.y - a.y - span + Math.hypot(span, dx);
    }
    at.push(length);
  }
  return { W, H, stops, tracks, leaders, d, at: at.map((value) => (length ? value / length : 0)) };
}

export default function RequestRoutes() {
  const [systemId, setSystemId] = useState(SYSTEMS[0].id);
  const [step, setStep] = useState(1);
  const narrow = useNarrow();
  const mapRef = useRef(null);
  const drawn = useInView(mapRef, { once: true, amount: 0.3 });
  const { hrefFor } = useCaseFile();

  const project = SYSTEMS.find((item) => item.id === systemId);
  const file = caseFiles[systemId];
  const map = routeMap(file.steps, narrow);
  const active = file.steps[step - 1];
  const total = file.steps.length;

  return (
    <section className="routes section" aria-labelledby="routes-title">
      <div className="container">
        <header className="section-heading">
          <div>
            <p className="eyebrow">(02) Request routes</p>
            <h2 id="routes-title">How a request travels.</h2>
          </div>
          <p className="section-aside">
            Follow one request through three shipped systems, across the interface, intelligence and
            infrastructure lines. Pick a system, then a stop. Every stop has its own link.
          </p>
        </header>

        <div className="routes-bar">
          <div className="routes-systems" role="group" aria-label="Choose a system">
            {SYSTEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === systemId}
                onClick={() => {
                  setSystemId(item.id);
                  setStep(1);
                }}
              >
                {caseFiles[item.id].short}
              </button>
            ))}
          </div>
          <dl className="routes-spec">
            <div>
              <dt>Role</dt>
              <dd>{file.role}</dd>
            </div>
            <div>
              <dt>Period</dt>
              <dd>{file.period}</dd>
            </div>
            <div>
              <dt>Stops</dt>
              <dd>{pad(total)}</dd>
            </div>
          </dl>
        </div>

        {narrow && (
          <p className="routes-legend">Lines, left to right: Interface · Intelligence · Infrastructure</p>
        )}

        <div
          ref={mapRef}
          className={`route-map${drawn ? ' is-drawn' : ''}${narrow ? ' is-narrow' : ''}`}
          style={{ aspectRatio: `${map.W} / ${map.H}` }}
        >
          {/* Keyed so the route redraws per system; the observed wrapper stays mounted. */}
          <svg key={`${systemId}-${narrow}`} viewBox={`0 0 ${map.W} ${map.H}`} aria-hidden="true" focusable="false">
            {map.tracks.map((d) => (
              <path key={d} d={d} className="route-track" />
            ))}
            {map.leaders.map((d) => (
              <path key={d} d={d} className="route-leader" />
            ))}
            <path d={map.d} pathLength="1" className="route-base" />
            <path
              d={map.d}
              pathLength="1"
              className="route-lit"
              style={{ strokeDasharray: `${map.at[step - 1]} 1` }}
            />
            {map.stops.map((stop, i) => {
              const n = i + 1;
              const state = n === step ? ' is-active' : n < step ? ' is-passed' : '';
              return (
                // Pointer shortcut only (SVG is aria-hidden); the labelled buttons are the keyboard path.
                <g key={stop.label} className={`route-station${state}`} onClick={() => setStep(n)}>
                  <circle className="route-hit" cx={stop.x} cy={stop.y} r="20" />
                  {n === step && <circle className="route-halo" cx={stop.x} cy={stop.y} r={narrow ? 12 : 15} />}
                  <circle className="route-dot" cx={stop.x} cy={stop.y} r={n === step ? (narrow ? 7 : 9) : narrow ? 5 : 7} />
                </g>
              );
            })}
          </svg>

          {!narrow && (
            <ul className="route-lanes" aria-hidden="true">
              {LANES.map((layer, i) => (
                <li key={layer} className={`layer-${layer}`} style={{ top: `${((70 + i * 100) / map.H) * 100}%` }}>
                  {layerLabels[layer]}
                </li>
              ))}
            </ul>
          )}

          <ol className="route-stops">
            {map.stops.map((stop, i) => {
              const n = i + 1;
              return (
                <li
                  key={stop.label}
                  className={`side-${stop.side}${n === step ? ' is-active' : ''}`}
                  style={{
                    left: `${((narrow ? 128 : stop.x) / map.W) * 100}%`,
                    top: `${(stop.y / map.H) * 100}%`,
                  }}
                >
                  <button type="button" aria-pressed={n === step} onClick={() => setStep(n)}>
                    <span className="route-stop-no">{pad(n)}</span>
                    <span className="route-stop-label">{stop.label}</span>
                    {narrow ? (
                      <span className="route-stop-layer">{layerLabels[stop.layer]}</span>
                    ) : (
                      <span className="sr-only">, {layerLabels[stop.layer]}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="route-reading">
          <div aria-live="polite" aria-atomic="true">
            <p className="route-meta">
              <span>
                Stop {pad(step)} / {pad(total)}
              </span>
              <span className={`route-layer layer-${active.layer}`}>{layerLabels[active.layer]}</span>
            </p>
            <p className="route-detail" key={`${systemId}-${step}`}>
              {active.detail}
            </p>
          </div>
          <div className="route-controls">
            <div className="route-stepper">
              {/* aria-disabled, not disabled: a disabled button would drop keyboard focus at the ends. */}
              <button type="button" aria-label="Previous stop" aria-disabled={step === 1} onClick={() => step > 1 && setStep(step - 1)}>
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next stop" aria-disabled={step === total} onClick={() => step < total && setStep(step + 1)}>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="route-actions">
              <Link className="button button-primary" to={hrefFor(project, step)} state={{ caseFile: true }}>
                Open the case file
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <CopyButton
                className="button button-light"
                text={shareUrlFor(project, step)}
                label="Copy link to this stop"
                done="Link copied"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
