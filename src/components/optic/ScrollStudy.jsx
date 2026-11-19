import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { archiveProjects } from '../../data/archivePortfolio';
import '../../styles/scroll-study.css';

const project = archiveProjects.find(item => item.slug === 'javascript-universe');
const studyImages = import.meta.env.BASE_URL + 'assets/cinema/';
const chapters = [
  { label: 'Read', title: 'Start with the line.', text: 'In JavaScript Universe, I put the running example beside its explanation. At step three, a new variable gets the value of an existing one.', caption: 'The Variables lesson, paused at step three.' },
  { label: 'Trace', title: 'Two names. One object.', text: 'The assignment copies a reference. The two arrows end at the same object, so changing a property through one name is visible through the other.', caption: 'Detail from the same screen: follow the two arrows.' },
  { label: 'Test', title: 'Change it once.', text: 'Try the same idea here. Write a name through alias, then compare what both variables read back.', caption: 'Working example · edit a property and read it through both names.' },
];
const layoutQuery = '(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';
const subscribeLayout = callback => {
  const media = window.matchMedia(layoutQuery);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};
const desktopStory = () => window.matchMedia(layoutQuery).matches;

function ReferenceExample({onResult}) {
  const [entry, setEntry] = useState('Jordan');
  function applyName(event) {
    event.preventDefault();
    const value = entry.trim();
    if (!value) return;
    const user = { name: 'Alex' };
    const alias = user;
    alias.name = value;
    onResult({ user: user.name, alias: alias.name });
  }
  return <div className="fs-example">
    <form onSubmit={applyName}>
      <label><span>Write through <b>alias</b></span>
        <span className="fs-example-line"><code>alias.name =</code><input aria-label="Value for alias.name" value={entry} onChange={event=>setEntry(event.target.value)} maxLength={20} spellCheck={false} autoComplete="off" /></span>
      </label>
      <button type="submit" disabled={!entry.trim()}>Run line <ArrowRight size={15} aria-hidden="true"/></button>
    </form>
    <button className="fs-reset" type="button" onClick={()=>{setEntry('Jordan');onResult({user:'Alex',alias:'Alex'});}}><RotateCcw size={13} aria-hidden="true"/> Reset example</button>
  </div>;
}

function Evidence({index, result, zoom}) {
  return <figure className="fs-figure" data-evidence={index+1}>
    <div className={'fs-glass fs-glass-'+index}>
      {index===0 && <motion.img style={zoom ? {scale:zoom,transformOrigin:'64% 61%'} : undefined} src={project.image} width="1440" height="900" loading="lazy" alt={project.imageAlt}/>}
      {index===1 && <img src={studyImages+'js-light-detail.webp'} width="800" height="450" loading="lazy" alt="The user and alias entries in the stack each have an arrow pointing to the same heap object."/>}
      {index===2 && <div className="fs-readback" aria-live="polite" aria-atomic="true">
        <span>Example output</span>
        <dl>{Object.entries(result).map(([binding, value])=><div key={binding}><dt>{binding}.name</dt><dd>{JSON.stringify(value)}</dd></div>)}</dl>
        <div className="fs-identity"><code>user === alias</code><b>true</b></div>
      </div>}
    </div>
    <figcaption><span>{chapters[index].caption}</span><span aria-hidden="true">{String(index+1).padStart(2,'0')} / 03</span></figcaption>
  </figure>;
}

export default function ScrollStudy() {
  const pinned = useSyncExternalStore(subscribeLayout, desktopStory, ()=>false);
  const track = useRef(null);
  const markers = useRef([]);
  const [active, setActive] = useState(0);
  const [result, setResult] = useState({ user:'Alex', alias:'Alex' });
  const {scrollYProgress} = useScroll({target:track,offset:['start center','end center']});
  const zoom=useTransform(scrollYProgress,[0,.2,.35],[1,1.04,1.3]);
  useEffect(()=>{
    if(!pinned) return;
    let scheduled = 0;
    function measure() {
      scheduled = 0;
      const guide = window.innerHeight * .54;
      let nearest = 0;
      markers.current.forEach((element,index)=>{
        if(element && element.getBoundingClientRect().top <= guide) nearest = index;
      });
      setActive(nearest);
    }
    const schedule = ()=>{ if(!scheduled) scheduled = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    return ()=>{cancelAnimationFrame(scheduled);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);};
  },[pinned]);
  return <section id="first-study" tabIndex={-1} className="fs" aria-labelledby="fs-title">
    <header className="fs-intro">
      <div className="fs-register"><span>Selected work</span><span>JavaScript Universe</span></div>
      <div className="fs-intro-row"><h2 id="fs-title">One line,<br/><em>explained.</em></h2>
        <div><p>What happens when two names point to one object? I built a JavaScript lesson that lets you see the answer.</p><Link to={project.href}>Read the case study <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
      </div>
    </header>
    <div className="fs-track" ref={track} data-layout={pinned?'pinned':'inline'}>
      {pinned && <div className="fs-screen"><Evidence key={active} index={active} result={result} zoom={zoom}/><div className="fs-progress" aria-hidden="true"><motion.i style={{scaleX:scrollYProgress}}/></div></div>}
      <div className="fs-chapters">{chapters.map((chapter,index)=>
        <article ref={node=>{markers.current[index]=node;}} key={chapter.label} className="fs-chapter" data-current={pinned&&active===index}>
          <div className="fs-step"><span aria-hidden="true">0{index+1}</span>{chapter.label}</div>
          <h3>{chapter.title}</h3>
          {index===0 && <code className="fs-line"><span>let</span> alias = user;</code>}
          <p>{chapter.text}</p>
          {index===2 && <ReferenceExample onResult={setResult}/>}
          {!pinned && <Evidence index={index} result={result}/>}
          {index===2 && <a className="fs-live" href={project.artifactUrl} target="_blank" rel="noreferrer">Open the live lesson <ArrowUpRight size={16} aria-hidden="true"/></a>}
        </article>)}</div>
    </div>
  </section>;
}
