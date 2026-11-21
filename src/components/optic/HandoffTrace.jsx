import { useRef, useState } from 'react';
import { ArrowUpRight, Check, ScanLine, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { maneEvidence } from '../../data/maneEvidence';
import { handoffSteps as steps } from '../../data/handoffSteps';

function CollectionReceipt({ recorded, toggle }) {
  return <div className="ho-receipt-stage">
    <div className="ho-receipt" data-recorded={recorded}>
      <div className="ho-slip-top"><span>Mane Mess</span><ScanLine size={27} strokeWidth={1.2} aria-hidden="true" /></div>
      <div className="ho-slip-caption">Tiffin collection</div>
      <dl><div><dt>Service</dt><dd>Meal subscription</dd></div><div><dt>Check-in</dt><dd>QR scan</dd></div></dl>
      <div className="ho-stamp" aria-live="polite" aria-atomic="true">{recorded ? <><Check aria-hidden="true" /> Collection recorded</> : 'Awaiting collection'}</div>
    </div>
    <button type="button" className="ho-scan-action" onClick={toggle}>
      {recorded ? <RotateCcw size={16} aria-hidden="true" /> : <ScanLine size={16} aria-hidden="true" />}
      {recorded ? 'Reset example' : 'Record example collection'}
    </button>
  </div>;
}

export default function HandoffTrace({ ref, active, onSelect }) {
  const [focused, setFocused] = useState(null);
  const [recorded, setRecorded] = useState(false);
  const tabs = useRef([]);
  const step = steps[active];
  const plate = maneEvidence.find(item => item.id === step.id);

  function moveFocus(event, index) {
    const last = steps.length - 1;
    const next = { ArrowRight: (index + 1) % steps.length, ArrowLeft: (index + last) % steps.length, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setFocused(next);
    tabs.current[next]?.focus();
  }

  return <section id="handoff-trace" ref={ref} tabIndex={-1} className="ho-trace" aria-labelledby="handoff-trace-heading">
    <div className="ho-bound">
      <header className="ho-section-head"><div><p className="ho-overline">Mane Mess / Full-stack development</p><h2 id="handoff-trace-heading">Trace it <em>back.</em></h2></div>
        <p>Start at collection. Work backwards to the plan and the day’s menu.</p></header>
      <div className="ho-steps" role="tablist" aria-label="Mane Mess workflow" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null); }}>
        {steps.map((item, i) => <button key={item.id} id={'step-' + item.id} role="tab" type="button"
          ref={el => { tabs.current[i] = el; }} tabIndex={(focused ?? active) === i ? 0 : -1} aria-selected={active === i}
          aria-controls={'panel-' + item.id} onFocus={() => setFocused(i)} onKeyDown={e => moveFocus(e, i)} onClick={() => { onSelect(i); setFocused(i); }}>
          <span aria-hidden="true">0{i + 1}</span>{item.label}
        </button>)}
      </div>
      {steps.map((item, i) => <div role="tabpanel" key={item.id} id={'panel-' + item.id} aria-labelledby={'step-' + item.id}
        hidden={active !== i} tabIndex={0} className="ho-panel">
        {active === i && <div className="ho-panel-grid">
          <div className="ho-panel-copy"><h3>{step.title}</h3><p>{step.copy}</p>
            <Link className="ho-link" to={step.to}>{step.action}<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
          <figure className={'ho-exhibit ho-exhibit-' + step.id}>
            {plate ? <div className="ho-live-print"><img src={plate.image} width="1440" height="900" loading="lazy" alt={plate.alt} /></div>
              : <CollectionReceipt recorded={recorded} toggle={() => setRecorded(current => !current)} />}
            <figcaption><span>{plate ? 'Public application screen' : 'Interactive collection example'}</span><span>{plate ? 'manemess.in' : 'Local demonstration'}</span></figcaption>
          </figure>
        </div>}
      </div>)}
    </div>
  </section>;
}
