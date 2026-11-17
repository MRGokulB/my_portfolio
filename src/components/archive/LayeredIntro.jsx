import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion,useReducedMotion,useScroll,useTransform } from 'framer-motion';
import { ArrowDown,ArrowUpRight } from 'lucide-react';
import { archiveIdentity,archiveProjects } from '../../data/archivePortfolio';
import FolioSurface from './FolioSurface';
export default function LayeredIntro(){
 const host=useRef(null),reduced=useReducedMotion();const {scrollYProgress:p}=useScroll({target:host,offset:['start start','end end']});
 const titleY=useTransform(p,[0,.5],['0%','-145%']),titleOpacity=useTransform(p,[0,.25,.4],[1,1,0]);
 const artY=useTransform(p,[0,.65],['0%','-95%']),artRotate=useTransform(p,[0,.65],[-9,18]),artScale=useTransform(p,[0,.65],[1,1.35]),artOpacity=useTransform(p,[0,.35,.65],[1,1,0]);
 const plateY=useTransform(p,[.12,.65],['110%','0%']),plateRotate=useTransform(p,[.12,.65],[12,0]);const noteY=useTransform(p,[.4,.8],[45,0]),noteOpacity=useTransform(p,[.4,.72],[0,1]);
 const project=archiveProjects[0];
 return <section ref={host} className={`archive-intro${reduced?' intro-still':''}`} aria-labelledby="archive-title">
  <div className="archive-intro-stage">
   <span className="intro-back-type" aria-hidden="true">g/b</span>
   <motion.img className="intro-brand-art" src={archiveIdentity.art} alt="" aria-hidden="true" fetchPriority="high" style={reduced?{}:{y:artY,rotate:artRotate,scale:artScale,opacity:artOpacity}}/>
   <motion.div className="intro-title-plane" style={reduced?{}:{y:titleY,opacity:titleOpacity}}><p>Gangaprasad Boddawar / Full-stack & AI engineer</p><h1 id="archive-title">Inside<br/><span>the work.</span></h1><div className="intro-cover-bottom"><p>Interfaces, intelligence,<br/>and everything between.</p><a href="#/works" onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();document.getElementById('archive-folio')?.scrollIntoView({behavior:reduced?'instant':'smooth'});}}>Skip to the folio <ArrowDown size={18} aria-hidden="true"/></a></div></motion.div>
   <motion.div className="intro-product-plane" style={reduced?{}:{y:plateY,rotate:plateRotate}}><FolioSurface project={project} depth priority/><div className="intro-product-register"><h2>Enclavia.ai</h2><Link to={project.href}>Open project <ArrowUpRight size={20} aria-hidden="true"/></Link></div></motion.div>
   <motion.aside className="intro-contribution" style={reduced?{}:{y:noteY,opacity:noteOpacity}}><span>01 / Enterprise AI</span><h2>The interface<br/>is the beginning.</h2><p>My work at Enclavia connects React interfaces, build-time prerendering and containerized Cloud Run delivery.</p><p className="intro-lens-hint">Switch to Engineering to look beneath the surface.</p></motion.aside>
   <div className="intro-scroll-note" aria-hidden="true"><span>Scroll to open</span><motion.i style={{scaleY:p}}/></div>
  </div>
 </section>;
}
