import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Cloud,
  Database,
  FileCheck2,
  FileText,
  Grip,
  Layers3,
  ListTodo,
  Network,
  RotateCcw,
  Search,
  Square,
  Workflow,
} from 'lucide-react';
import { closureSource, projectStories } from '../../data/projectStories';
import { portfolioData } from '../../data/portfolio';

const icons = {
  web: Braces,
  api: Network,
  data: Database,
  cloud: Cloud,
  document: FileText,
  search: Search,
  queue: ListTodo,
  output: FileCheck2,
  code: Braces,
  stack: Layers3,
};
const depths = [2, 4, 6, 8];

function Surface({ node, selected, onClick, children, className = '', flat, reduced }) {
  const Icon = icons[node.icon];
  return (
    <motion.button
      type="button"
      className={['project-node', className, selected ? 'is-selected' : ''].join(' ')}
      data-node={node.id}
      aria-label={node.title}
      aria-pressed={selected}
      aria-controls="project-explanation"
      aria-describedby={node.id === 'source' ? 'closure-source' : undefined}
      onClick={onClick}
      initial={false}
      animate={{ z: flat ? 0 : selected ? 22 : 0 }}
      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 210, damping: 28 }}
    >
      {depths.map((depth) => (
        <span
          key={depth}
          className="node-contour"
          style={{ transform: 'translateZ(-' + depth + 'px)' }}
          aria-hidden="true"
        />
      ))}
      <span className="node-face">
        <span className="node-title">
          <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
          <strong>{node.title}</strong>
        </span>
        <span className="node-tech">{node.tech}</span>
        {children || <span className="node-note">{node.note}</span>}
        <span className="node-selected" aria-hidden="true">
          {selected ? 'Selected' : 'Explore'}
          <ArrowRight size={13} />
        </span>
      </span>
    </motion.button>
  );
}

function Connections({ board, story, active }) {
  const [geometry, setGeometry] = useState(null);
  useEffect(() => {
    const element = board.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      const paths = story.edges
        .map(([from, to], index) => {
          const start = element.querySelector('[data-node="' + from + '"]');
          const end = element.querySelector('[data-node="' + to + '"]');
          if (!start || !end) return null;
          const a = {
            x: start.offsetLeft + start.offsetWidth / 2,
            y: start.offsetTop + start.offsetHeight / 2,
          };
          const b = {
            x: end.offsetLeft + end.offsetWidth / 2,
            y: end.offsetTop + end.offsetHeight / 2,
          };
          const vertical = to === 'runtime' || Math.abs(b.y - a.y) > Math.abs(b.x - a.x);
          const direction = Math.sign(vertical ? b.y - a.y : b.x - a.x);
          if (vertical) {
            a.y += direction * (start.offsetHeight / 2 + 3);
            b.y -= direction * (end.offsetHeight / 2 + 3);
          } else {
            a.x += direction * (start.offsetWidth / 2 + 3);
            b.x -= direction * (end.offsetWidth / 2 + 3);
          }
          const delta = vertical ? (b.y - a.y) / 2 : (b.x - a.x) / 2;
          const d =
            'M' +
            a.x +
            ',' +
            a.y +
            ' C' +
            (vertical ? a.x : a.x + delta) +
            ',' +
            (vertical ? a.y + delta : a.y) +
            ' ' +
            (vertical ? b.x : b.x - delta) +
            ',' +
            (vertical ? b.y - delta : b.y) +
            ' ' +
            b.x +
            ',' +
            b.y;
          return { d, index };
        })
        .filter(Boolean);
      setGeometry({ width: element.clientWidth, height: element.clientHeight, paths });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [board, story]);
  if (!geometry) return null;
  return (
    <svg
      className="project-connections"
      viewBox={'0 0 ' + geometry.width + ' ' + geometry.height}
      aria-hidden="true"
    >
      <defs>
        <marker
          id={'flow-arrow-' + story.id}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path className="flow-arrow" d="M1 1 L7 4 L1 7 Z" />
        </marker>
      </defs>
      {geometry.paths.map((path) => (
        <path
          key={path.index}
          d={path.d}
          markerEnd={'url(#flow-arrow-' + story.id + ')'}
          className={active > path.index ? 'is-traced' : ''}
        />
      ))}
    </svg>
  );
}

function RuntimeScene({ story, step, choose, flat, reduced }) {
  const frame = step === 1 ? 'greet()' : step === 3 ? 'sayHello()' : null;
  const highlighted = [0, 4, 2, 5][step];
  return (
    <>
      <Surface
        node={{ ...story.nodes[0], title: 'Example code' }}
        selected={step === 0}
        onClick={() => choose(0)}
        className="runtime-code"
        flat={flat}
        reduced={reduced}
      >
        <code className="example-source" id="closure-source">
          {closureSource.map((line, index) => (
            <span key={line} className={index === highlighted ? 'current-line' : ''}>
              {line}
            </span>
          ))}
        </code>
      </Surface>
      <Surface
        node={{
          ...story.nodes[step === 3 ? 3 : 1],
          title: 'Call stack',
          tech: frame || 'Global context',
        }}
        selected={step === 1 || step === 3}
        onClick={() => choose(step === 3 ? 3 : 1)}
        className="runtime-stack"
        flat={flat}
        reduced={reduced}
      >
        <span
          className="call-frames"
          aria-label={'Call stack: ' + (frame ? frame + ', then global' : 'global')}
        >
          {frame && <span className="call-frame active-frame">{frame}</span>}
          <span className="call-frame">global</span>
        </span>
      </Surface>
      <Surface
        node={{ ...story.nodes[2], title: 'Scope' }}
        selected={step === 2}
        onClick={() => choose(2)}
        className="runtime-memory"
        flat={flat}
        reduced={reduced}
      >
        <span className="memory-binding">
          {step === 0 ? (
            'No local binding yet'
          ) : (
            <>
              <span>name</span>
              <ArrowRight size={16} aria-hidden="true" />
              <strong>"Ada"</strong>
            </>
          )}
        </span>
        <span className="memory-note">
          {step >= 2
            ? 'Retained by the closure'
            : step === 1
              ? 'Local to greet()'
              : 'Step forward to allocate'}
        </span>
      </Surface>
      {step === 3 && (
        <span className="runtime-result" role="status">
          sayHello() returns <strong>"Ada"</strong>
        </span>
      )}
    </>
  );
}

export default function ProjectExplorer() {
  const [projectIndex, setProjectIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [flat, setFlat] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reduced = useReducedMotion();
  const board = useRef(null);
  const pointer = useRef(null);
  const dragged = useRef(false);
  const tiltX = useMotionValue(18);
  const tiltY = useMotionValue(-10);
  const springX = useSpring(tiltX, { stiffness: 180, damping: 28 });
  const springY = useSpring(tiltY, { stiffness: 180, damping: 28 });
  const story = projectStories[projectIndex];
  const node = story.nodes[step];
  const project = portfolioData.projects.find((item) => item.id === story.projectId);
  function resetView() {
    tiltX.set(18);
    tiltY.set(-10);
  }
  function chooseProject(index) {
    setProjectIndex(index);
    setStep(0);
    resetView();
  }
  function pointerDown(event) {
    dragged.current = false;
    if (
      flat ||
      reduced ||
      event.pointerType === 'touch' ||
      event.button !== 0 ||
      event.target.closest('button')
    )
      return;
    pointer.current = {
      x: event.clientX,
      y: event.clientY,
      tiltX: tiltX.get(),
      tiltY: tiltY.get(),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }
  function pointerMove(event) {
    if (!pointer.current) return;
    if (
      Math.abs(event.clientX - pointer.current.x) + Math.abs(event.clientY - pointer.current.y) >
      4
    )
      dragged.current = true;
    tiltY.set(
      Math.max(
        -16,
        Math.min(-4, pointer.current.tiltY + (event.clientX - pointer.current.x) * 0.07)
      )
    );
    tiltX.set(
      Math.max(12, Math.min(24, pointer.current.tiltX - (event.clientY - pointer.current.y) * 0.07))
    );
  }
  function pointerUp(event) {
    pointer.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  }
  function activateVisibleNode(event) {
    if (event.target.closest('button') || dragged.current) return;
    // Touch scrolling can leave CSS 3D hit testing on the board rather than its
    // painted face. Resolve that tap against the visible bounds, then use the
    // same native button and keyboard handler. Normal clicks take the usual path.
    const candidates = [...(board.current?.querySelectorAll('.project-node') || [])].filter(
      (node) => {
        const bounds = node.querySelector('.node-face').getBoundingClientRect();
        return (
          event.clientX >= bounds.left &&
          event.clientX <= bounds.right &&
          event.clientY >= bounds.top &&
          event.clientY <= bounds.bottom
        );
      }
    );
    const button =
      candidates.find((node) => node.getAttribute('aria-pressed') === 'true') || candidates[0];
    if (button) {
      button.focus({ preventScroll: true });
      button.click();
    }
  }
  return (
    <div
      className={'project-explorer story-' + story.color}
      data-project={story.id}
      data-step={step}
      data-flat={flat}
      data-reduced-motion={Boolean(reduced)}
    >
      <div className="project-picker" role="group" aria-label="Choose a project to explore">
        {projectStories.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={projectIndex === index}
            aria-controls="project-scene"
            onClick={() => chooseProject(index)}
          >
            <span className="picker-number" aria-hidden="true">
              0{index + 1}
            </span>
            <span>
              <strong>{item.name}</strong>
              <span>{item.kind}</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="explorer-layout">
        <div
          className="project-scene"
          id="project-scene"
          role="region"
          aria-label={story.name + ' interactive explanation'}
        >
          <div className="scene-introduction">
            <Workflow size={18} aria-hidden="true" />
            <p>{story.premise}</p>
          </div>
          <div
            className={'scene-stage' + (dragging ? ' is-dragging' : '')}
            onPointerDown={pointerDown}
            onPointerMove={pointerMove}
            onPointerUp={pointerUp}
            onPointerCancel={pointerUp}
            onLostPointerCapture={pointerUp}
            onClick={activateVisibleNode}
          >
            <motion.div
              key={story.id}
              ref={board}
              className={'scene-board layout-' + story.layout}
              initial={{ y: reduced ? 0 : 10 }}
              animate={{ y: 0 }}
              transition={{ duration: reduced ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{
                rotateX: flat ? 0 : reduced ? 18 : springX,
                rotateY: flat ? 0 : reduced ? -10 : springY,
              }}
            >
              <Connections board={board} story={story} active={step} />
              {story.layout === 'runtime' ? (
                <RuntimeScene
                  story={story}
                  step={step}
                  choose={setStep}
                  flat={flat}
                  reduced={reduced}
                />
              ) : (
                story.nodes.map((item, index) => (
                  <Surface
                    key={item.id}
                    node={item}
                    selected={step === index}
                    onClick={() => setStep(index)}
                    className={'node-' + item.id}
                    flat={flat}
                    reduced={reduced}
                  />
                ))
              )}
            </motion.div>
          </div>
          <div className="scene-controls">
            <span className="step-count" aria-live="polite">
              Step {step + 1} of {story.nodes.length}
            </span>
            <button
              type="button"
              className="next-step"
              onClick={() => setStep((step + 1) % story.nodes.length)}
            >
              {step === story.nodes.length - 1 ? 'Start again' : 'Next step'}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="view-toggle"
              aria-pressed={flat}
              onClick={() => {
                setFlat(!flat);
                resetView();
              }}
            >
              <Square size={15} aria-hidden="true" />
              Flat view
            </button>
            <button
              type="button"
              className="reset-scene"
              aria-label="Reset diagram view"
              onClick={() => {
                setStep(0);
                setFlat(false);
                resetView();
              }}
            >
              <RotateCcw size={16} aria-hidden="true" />
            </button>
          </div>
          <p className="scene-caption">{story.caption}</p>
          <span className="scene-drag-hint" aria-hidden="true">
            <Grip size={13} />
            Drag the space around the nodes to change perspective
          </span>
        </div>
        <div className="project-explanation" id="project-explanation">
          <figure className="explorer-screenshot">
            <img
              src={import.meta.env.BASE_URL + 'assets/' + story.image}
              alt={story.name + ' website screenshot'}
              width="1280"
              height="900"
            />
            <figcaption>{story.name}</figcaption>
          </figure>
          <div className="project-insight" aria-live="polite" aria-atomic="true">
            <h2>{node.heading}</h2>
            <p>{node.detail}</p>
          </div>
          <a
            className="text-link"
            href={
              project.liveUrl ||
              'mailto:' +
                portfolioData.personal.email +
                '?subject=' +
                encodeURIComponent('Tell me about ' + story.name)
            }
            target={project.liveUrl ? '_blank' : undefined}
            rel={project.liveUrl ? 'noreferrer' : undefined}
          >
            {project.liveUrl ? 'Explore the live project' : 'Discuss this project'}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
