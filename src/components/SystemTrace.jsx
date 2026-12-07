import { useId, useRef } from 'react';
import { layerLabels } from '../data/caseFiles';

const pad = (n) => String(n).padStart(2, '0');

// Inspectable architecture: a WAI-ARIA tablist of pipeline stages. Arrow keys / Home / End move
// between stages; the selected stage is owned by the caller (URL or local state).
export default function SystemTrace({ steps, step, onStep, title, tone = 'paper' }) {
  const id = useId();
  const tabs = useRef([]);
  const active = steps[step - 1];
  const progress = steps.length > 1 ? (step - 1) / (steps.length - 1) : 1;

  const onKeyDown = (event) => {
    // Read the position from focus, not the prop: router updates render in a transition, so the
    // prop can lag behind fast key repeats.
    if (event.altKey || event.ctrlKey || event.metaKey) return; // keep browser shortcuts (Alt+← = Back)
    const current = tabs.current.indexOf(event.target) + 1 || step;
    const keys = { ArrowRight: current + 1, ArrowDown: current + 1, ArrowLeft: current - 1, ArrowUp: current - 1, Home: 1, End: steps.length };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = ((keys[event.key] - 1 + steps.length) % steps.length) + 1;
    onStep(next);
    tabs.current[next - 1]?.focus();
  };

  return (
    <div className={`trace trace-${tone}`} style={{ '--trace-progress': progress, '--trace-count': steps.length }}>
      <div className="trace-rail" aria-hidden="true">
        <span className="trace-rail-fill" />
      </div>
      <div className="trace-stages" role="tablist" aria-label={`${title} architecture stages`} onKeyDown={onKeyDown}>
        {steps.map((item, index) => {
          const n = index + 1;
          const selected = n === step;
          return (
            <button
              key={item.label}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${n}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              className={`trace-stage layer-${item.layer}${n < step ? ' is-passed' : ''}`}
              onClick={() => onStep(n)}
            >
              <span className="trace-node" aria-hidden="true" />
              <span className="trace-index">({pad(n)})</span>
              <span className="trace-label">{item.label}</span>
            </button>
          );
        })}
      </div>
      <div
        className="trace-panel"
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${step}`}
        tabIndex={0}
      >
        <p className="trace-meta">
          <span>
            Stage {pad(step)} / {pad(steps.length)}
          </span>
          <span className={`trace-layer layer-${active.layer}`}>[{layerLabels[active.layer]}]</span>
        </p>
        <p className="trace-detail" key={step}>
          {active.detail}
        </p>
      </div>
    </div>
  );
}
