import {useRef} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'framer-motion';
import {ArrowDown, ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import ScrollStudy from './ScrollStudy';
import FieldIndex from './FieldIndex';
import '../../styles/optic-home.css';
import '../../styles/field-cover.css';

const portrait = import.meta.env.BASE_URL+'assets/cinema/portrait-';

export default function FieldHome(){
  const cover=useRef(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:cover,offset:['start start','end start']});
  const drift=useTransform(scrollYProgress,[0,1],['0%','9%']);
  const scale=useTransform(scrollYProgress,[0,1],[1,1.065]);
  function readStudy(){
    const section=document.getElementById('first-study');
    section?.focus({preventScroll:true});
    section?.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
  }
  return <div className="fn-home">
    <section ref={cover} className="fn-cover" aria-labelledby="field-author">
      <div className="fn-spread">
        <div className="fn-portrait-bleed">
          <motion.img src={portrait+'896.webp'} srcSet={`${portrait}448.webp 448w, ${portrait}672.webp 672w, ${portrait}896.webp 896w`} sizes="(max-width: 680px) 96vw, 52vw" width="896" height="1200" alt="Gangaprasad Boddawar" fetchPriority="high" style={reduced?undefined:{y:drift,scale}}/>
        </div>
        <div className="fn-imprint"><i/> Engineering field notes <span>/</span> Portfolio</div>
        <div className="fn-byline">
          <p className="fn-role">Full-stack &amp; AI engineer</p>
          <h1 id="field-author">Gangaprasad<br/><em>Boddawar.</em></h1>
          <p className="fn-introduction">I build software that makes complex systems easier to understand. Start with a JavaScript lesson where two names point to the same object.</p>
          <div className="fn-actions"><button type="button" onClick={readStudy}>Read the first study <ArrowDown size={16} aria-hidden="true"/></button><Link to="/works">All projects <ArrowUpRight size={15} aria-hidden="true"/></Link></div>
        </div>
        <span className="fn-margin-note">Nanded, Maharashtra</span>
      </div>
    </section>
    <ScrollStudy/>
    <FieldIndex/>
  </div>;
}
