import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import OpticalInstrument from './OpticalInstrument';
import Sequence from './Sequence';
import { archiveIdentity } from '../../data/archivePortfolio';
import '../../styles/optic-home.css';

const settings = [
  {name:'Interface',label:'Reveal a reference',evidence:'Two variable names. One object in memory.',url:'/works/javascript-universe',project:'JavaScript Universe',color:'#a13c28'},
  {name:'Logic',label:'Follow a decision',evidence:'Looking for 40? At node 30, the search turns right.',url:'/works/dsa-universe',project:'DSA Universe',color:'#28685e'},
  {name:'Delivery',label:'Trace the output',evidence:'From a React interface to a container on Cloud Run.',url:'/works/enclavia',project:'Enclavia.ai',color:'#795724'}
];

export default function BenchHome() {
  const [mode,setMode]=useState(0);
  const host=useRef(null);
  const chapter=useRef(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:host,offset:['start start','end start']});
  const lift=useTransform(scrollYProgress,[0,1],[0,-20]);
  const active=settings[mode];
  function seeWork() {
    chapter.current?.focus({preventScroll:true});
    chapter.current?.scrollIntoView({block:'start',behavior: reduced ? 'instant' : 'smooth'});
  }
  return <div className="ob-home" style={{'--ob-active':active.color}}>
    <section className="ob-hero" ref={host} aria-labelledby="ob-title">
      <div className="ob-edition"><span><i/> Portfolio <b>/</b> The optical bench</span><span>Nanded, India</span></div>
      <div className="ob-stage">
        <div className="ob-intro">
          <p className="ob-role">Gangaprasad Boddawar <span>Full-stack &amp; AI engineer</span></p>
          <h1 id="ob-title">Look<br/><em>closer.</em></h1>
          <p className="ob-deck">I build interfaces that show how things work, from a single line of JavaScript to the systems behind an AI product.</p>
          <div className="ob-actions"><button type="button" onClick={seeWork}>Explore the work <ArrowDown size={17}/></button><Link to="/about">Meet the engineer <ArrowUpRight size={15}/></Link></div>
        </div>
        <motion.div className="ob-machine" style={reduced ? undefined : {y:lift}}>
          <div className="ob-meter" aria-hidden="true"><span>FIG. A</span><i/><span>OPTICAL ASSEMBLY</span></div>
          <OpticalInstrument mode={mode} progress={scrollYProgress}/>
        </motion.div>
      </div>
      <div className="ob-console">
        <div className="ob-console-title"><span className="ob-label">Instrument settings</span><span>Choose a focus</span></div>
        <div className="ob-controls" role="group" aria-label="Choose an instrument focus">{settings.map((item,index)=><button type="button" key={item.name} aria-pressed={mode===index} onClick={()=>setMode(index)}><small aria-hidden="true">{mode===index?'✓':'0'+(index+1)}</small>{item.name}</button>)}</div>
        <div className="ob-reading" aria-live="polite"><Link to={active.url}>{active.project} <ArrowUpRight size={15}/></Link><span>{active.evidence}</span></div>
      </div>
    </section>
    <div ref={chapter} tabIndex={-1} className="ob-chapter"><Sequence key={mode} initialMode={mode}/></div>
    <section className="ob-end" aria-labelledby="ob-end-title">
      <div className="ob-person"><img src={`${import.meta.env.BASE_URL}assets/cinema/portrait-448.webp`} width="448" height="600" loading="lazy" alt="Gangaprasad Boddawar"/><span>Gangaprasad Boddawar<br/>Nanded, Maharashtra</span></div>
      <div><span className="ob-label">Correspondence</span><h2 id="ob-end-title">Have a role<br/><em>in mind?</em></h2><Link to="/contact">Start a conversation <ArrowRight size={21}/></Link></div>
      <div className="ob-end-side"><p>For a closer look at my work history, projects and education.</p><a href={archiveIdentity.resume} target="_blank" rel="noreferrer">Read my résumé <ArrowUpRight size={16}/></a></div>
    </section>
  </div>;
}
