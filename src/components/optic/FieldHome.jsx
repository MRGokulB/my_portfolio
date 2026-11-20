import {useRef} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'framer-motion';
import {ArrowDown, ArrowRight, ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import ManeStudy from './ManeStudy';
import FieldIndex from './FieldIndex';
import TreeStudy, {BranchPlate} from './TreeStudy';
import '../../styles/optic-home.css';
import '../../styles/field-cover.css';
import '../../styles/atlas.css';

const portrait = import.meta.env.BASE_URL+'assets/cinema/portrait-';
const contents=[['01','Mane Mess','first-study'],['02','Production systems','production-work'],['03','A search in steps','tree-study']];
export default function FieldHome(){
  const cover=useRef(null),reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:cover,offset:['start start','end start']});
  const lift=useTransform(scrollYProgress,[0,1],[0,-36]);
  const settle=useTransform(scrollYProgress,[0,1],[-5,0]);
  function read(id, openPlate=false){
    const plate=cover.current?.querySelector('.at-proof'), board=document.querySelector('.at-board');
    const section=document.getElementById(id);
    if (!section) return;
    if (openPlate && plate && board && document.startViewTransition && !reduced && window.innerWidth>700) {
      plate.style.viewTransitionName='branch-specimen';
      const change=document.startViewTransition(()=>{
        plate.style.removeProperty('view-transition-name');
        board.style.viewTransitionName='branch-specimen';
        section.focus({preventScroll:true});
        section.scrollIntoView({block:'start',behavior:'instant'});
      });
      change.finished.finally(()=>{
        plate.style.removeProperty('view-transition-name');
        board.style.removeProperty('view-transition-name');
      });
      return;
    }
    section.focus({preventScroll:true});section.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
  }
  return <div className="fn-home at-home">
    <section ref={cover} className="at-cover" aria-labelledby="field-author">
      <div className="at-inner">
        <div className="at-rule"><span>Field notes / An atlas of working systems</span><span>Nanded, Maharashtra</span></div>
        <div className="at-jacket">
          <div className="at-author"><p className="at-kicker">Full-stack &amp; AI engineer</p>
            <h1 id="field-author">Gangaprasad<br/><em>Boddawar.</em></h1>
            <p className="at-intro">I build full-stack software for everyday work. At Mane Mess, that means connecting the lunch menu, meal plans and daily tiffin collection.</p>
            <div className="at-actions"><button onClick={()=>read('first-study')}>Explore Mane Mess <ArrowDown size={16}/></button><Link to="/works">All projects <ArrowUpRight size={15}/></Link></div>
          </div>
          <div className="at-art">
            <figure className="at-portrait">
              <img src={portrait+'896.webp'} srcSet={`${portrait}448.webp 448w, ${portrait}672.webp 672w, ${portrait}896.webp 896w`} sizes="(max-width:700px) 87vw, 39vw" width="896" height="1200" alt="Gangaprasad Boddawar" fetchPriority="high"/>
              <figcaption><i/> Author’s portrait <span>Fig. 01</span></figcaption>
            </figure>
            <motion.button className="at-proof" style={reduced?{rotate:-4}:{y:lift,rotate:settle}} onClick={()=>read('tree-study',true)} aria-label="Explore the binary search tree">
              <span className="at-proof-label">Working drawing <i>02b</i></span><BranchPlate mini path={[50,30]}/><span className="at-proof-foot">Search tree <ArrowUpRight size={13}/></span>
            </motion.button>
          </div>
        </div>
        <nav className="at-contents" aria-label="In this edition"><span>In this edition</span>{contents.map(([n,title,id])=><button key={n} onClick={()=>read(id)}><small>{n}</small>{title}<ArrowRight size={14}/></button>)}</nav>
      </div>
    </section>
    <ManeStudy/>
    <FieldIndex><TreeStudy/></FieldIndex>
  </div>;
}
