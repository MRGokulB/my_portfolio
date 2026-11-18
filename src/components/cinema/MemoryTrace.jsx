import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import "../../styles/cinema-trace.css";

const frames = [
  {
    action: "Create", code: "const shot = { take: 1 };",
    title: "A name for an object.",
    note: "The object literal creates object A. The binding shot holds a reference to it.",
    state: "shot points to A, whose take is 1. edit is not initialized yet.",
    firstTake: 1, editTarget: null,
  },
  {
    action: "Share", code: "let edit = shot;",
    title: "Two names. One object.",
    note: "Assigning shot to edit copies the reference. Both bindings lead to A; JavaScript hasn’t copied the object.",
    state: "shot and edit both point to A, whose take is 1.",
    firstTake: 1, editTarget: "A",
  },
  {
    action: "Mutate", code: "edit.take = 2;",
    title: "One change shows up twice.",
    note: "The assignment changes a property on A. Read shot.take or edit.take and you get the same new value: 2.",
    state: "shot and edit still point to A. A’s take changed to 2.",
    firstTake: 2, editTarget: "A",
  },
  {
    action: "Rebind", code: "edit = { take: 3 };",
    title: "The paths split.",
    note: "A new object, B, becomes the value of edit. The binding shot still points to A, and A still has take: 2.",
    state: "shot points to A with take 2. edit now points to B with take 3.",
    firstTake: 2, editTarget: "B",
  },
];

function MemoryDiagram({ frame, index }) {
  return (
    <figure className="memory-trace__figure">
      <div className="memory-trace__labels" aria-hidden="true"><span>Bindings</span><span>Heap objects</span></div>
      <div className="memory-trace__graph" aria-hidden="true">
        <div className="memory-trace__column">
          <div className="memory-trace__node">shot</div>
          <div className="memory-trace__node" data-empty={!frame.editTarget}>edit</div>
        </div>
        <svg key={index} className="memory-trace__paths" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 25 H100" />
          {frame.editTarget && (
            <path className="memory-trace__changed" pathLength="1" d={frame.editTarget === "A" ? "M0 75 C50 75 50 25 100 25" : "M0 75 H100"} />
          )}
        </svg>
        <div className="memory-trace__column">
          <div className="memory-trace__object" data-mutated={index === 2}><b>A</b><code>take: {frame.firstTake}</code></div>
          <div className="memory-trace__object" data-empty={frame.editTarget !== "B"}><b>B</b><code>{frame.editTarget === "B" ? "take: 3" : "—"}</code></div>
        </div>
      </div>
      <figcaption className="memory-trace__sr">{frame.state}</figcaption>
    </figure>
  );
}

export default function MemoryTrace() {
  const [index, setIndex] = useState(0);
  const tabs = useRef([]);
  const frame = frames[index];
  const last = index === frames.length - 1;

  function moveTab(event, position) {
    const nextIndex = {
      ArrowRight: (position + 1) % frames.length,
      ArrowLeft: (position + frames.length - 1) % frames.length,
      Home: 0, End: frames.length - 1,
    }[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    setIndex(nextIndex);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <section className="memory-trace" aria-labelledby="trace-heading">
      <header className="memory-trace__head">
        <span className="memory-trace__kicker">Interactive edition / JavaScript</span>
        <h2 id="trace-heading">Follow the <em>reference.</em></h2>
        <p>A four-line memory experiment made for this portfolio. Step through the code to see where each name points.</p>
      </header>
      <div className="memory-trace__tabs" role="tablist" aria-label="Choose a memory frame">
        {frames.map((item, position) => (
          <button type="button" role="tab" key={item.action} id={`memory-tab-${position}`}
            aria-selected={position === index} aria-controls={`memory-panel-${position}`}
            tabIndex={position === index ? 0 : -1}
            ref={(element) => { tabs.current[position] = element; }}
            onClick={() => setIndex(position)} onKeyDown={(event) => moveTab(event, position)}>
            <span aria-hidden="true">0{position + 1}</span> {item.action}
          </button>
        ))}
      </div>
      {frames.map((item, position) => (
        <div key={item.action} id={`memory-panel-${position}`} role="tabpanel"
          aria-labelledby={`memory-tab-${position}`} hidden={position !== index} tabIndex={0}>
          {position === index && (
            <div className="memory-trace__stage">
              <div className="memory-trace__copy">
                <code className="memory-trace__code">{frame.code}</code>
                <h3>{frame.title}</h3>
                <p>{frame.note}</p>
              </div>
              <MemoryDiagram frame={frame} index={index} />
            </div>
          )}
        </div>
      ))}
      <footer className="memory-trace__foot">
        <span>A and B are illustrative object labels, not measured addresses.</span>
        <div>
          <button type="button" disabled={index === 0} aria-label="Previous memory frame" onClick={() => setIndex(index - 1)}><ArrowLeft size={17} aria-hidden="true" /></button>
          <button type="button" className="memory-trace__next" onClick={() => setIndex(last ? 0 : index + 1)}>
            {last ? "Replay" : "Next frame"} {last ? <RotateCcw size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
          </button>
        </div>
      </footer>
      <span className="memory-trace__sr" role="status">Frame {index + 1} of 4. {frame.state}</span>
    </section>
  );
}
