import { useId, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { archiveProjects } from '../../data/archivePortfolio';
import '../../styles/atlas.css';

// The four values and their branches match the public Trees lesson.
const nodes = {
  50: {x:350,y:97,left:30,right:70}, 30: {x:213,y:213,right:40},
  70: {x:499,y:219}, 40: {x:307,y:330}
};
const edges = [[50,30],[50,70],[30,40]];
const choices = [40,70,35];
const project = archiveProjects.find(item=>item.slug==='dsa-universe');

function trace(target) {
  const path=[]; let key=50;
  while (key!==undefined) {
    path.push(key);
    if (key===target) return path;
    key=nodes[key][target<key?'left':'right'];
  }
  return [...path,null];
}

// Parallel engraved lines follow the same cubic as each search-tree edge.
function branchCurve(from,to,offset=0) {
  const a=nodes[from],b=nodes[to],dx=b.x-a.x;
  return `M ${a.x+offset} ${a.y+8} C ${a.x+offset+dx*.1} ${a.y+82}, ${b.x+offset-dx*.10} ${b.y-72}, ${b.x+offset} ${b.y+1}`;
}

export function BranchPlate({path=[], mini=false}) {
  const uid=useId().replace(/:/g,''); const current=path.at(-1);
  return <svg className="at-tree" viewBox={mini?'140 25 430 355':'65 10 570 385'} aria-hidden="true" focusable="false">
    <defs>
      <pattern id={uid+'-grid'} width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="#858c78"/></pattern>
      <pattern id={uid+'-hatch'} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0 V5" stroke="#86553b" strokeWidth="1"/></pattern>
    </defs>
    {!mini && <g><rect x="78" y="20" width="544" height="358" fill={'url(#'+uid+'-grid)'} opacity=".42"/>{[84,615].map(x=><path key={x} d={`M${x-5} 37h10m-5 -5v10 M${x-5} 362h10m-5 -5v10`} stroke="#b7b7a0" fill="none"/>)}</g>}
    {edges.map(([a,b])=>{const on=path.includes(b);return <g key={b}>
      <path d={branchCurve(a,b)} stroke="#242e2a" strokeWidth="23" fill="none"/>
      {Array.from({length:11},(_,i)=><path key={i} d={branchCurve(a,b,(i-5)*1.9)} fill="none" stroke={on?'#f0aa72':'#adae92'} strokeWidth={on?1.45:.86}/>)}
      {on&&<path className="at-edge" d={branchCurve(a,b)} pathLength="1" fill="none" stroke="#fecc9d" strokeWidth="2.4"/>}
    </g>;})}
    {Object.entries(nodes).map(([key,n])=>{const k=Number(key),active=k===current,seen=path.includes(k);return <g key={key} transform={`translate(${n.x} ${n.y})`}>
      <ellipse cy="11" rx="43" ry="28" fill="#17231f" stroke={seen?'#de9866':'#929781'} strokeWidth="1.2"/>
      {[9,6,3].map(y=><path key={y} d={`M-43 ${y} a43 28 0 0 0 86 0`} fill="none" stroke={seen?'#bd865f':'#78806d'} strokeWidth=".95"/>)}
      <ellipse rx="43" ry="28" fill={active?'#efa775':seen?'#d6c29d':'#c4be9d'} stroke="#16221d" strokeWidth="2"/>
      <ellipse rx="38" ry="24" fill={'url(#'+uid+'-hatch)'} opacity=".65"/>
      <ellipse rx="26" ry="18" fill={active?'#f4b683':'#e0d9bc'}/>
      <text y="6" textAnchor="middle" fill="#20271f" fontFamily="Georgia,serif" fontStyle="italic" fontSize="23">{key}</text>
      {active&&!mini&&<path d="M-6 -44h12l-6 7z" fill="#ffb17c"/>}
    </g>})}
  </svg>;
}

export default function TreeStudy({casePage=false}) {
  const [target,setTarget]=useState(40),[step,setStep]=useState(0);
  const route=trace(target), here=route[step], end=step===route.length-1;
  const description=here===null?`${target} is absent. There is no node on this branch.`:here===target?`Found ${target}. The search ends here.`:
    `${target} is ${target<here?'smaller':'larger'} than ${here}. Take the ${target<here?'left':'right'} branch.`;
  const ref=useRef(null), reduce=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:['start end','start 35%']});
  const tilt=useTransform(scrollYProgress,[0,1],[7,0]), y=useTransform(scrollYProgress,[0,1],[24,0]);
  return <section id="tree-study" tabIndex="-1" className="at-study" aria-labelledby="at-tree-title" ref={ref}>
    <div className="at-inner"><div className="at-rule"><span>Working models</span><span>Fig. 02 / DSA Universe</span></div>
    <div className="at-lab">
      <div className="at-story"><span className="at-kicker">A binary search tree</span>
        <h2 id="at-tree-title">Follow the <em>branch.</em></h2>
        <p>In DSA Universe, I draw the decisions an algorithm makes. Pick a number and follow the search, one comparison at a time.</p>
        <fieldset className="at-target"><legend>Find a value</legend>{choices.map(t=><button key={t} aria-pressed={target===t} onClick={()=>{setTarget(t);setStep(0)}}>{t}</button>)}</fieldset>
        {casePage ? <a href={project.artifactUrl} target="_blank" rel="noreferrer">Open the original lesson <ArrowUpRight size={15} aria-hidden="true"/></a> : <Link to={project.href}>Inside DSA Universe <ArrowUpRight size={15} aria-hidden="true"/></Link>}
      </div>
      <div className="at-table"><motion.figure className="at-board" style={reduce?undefined:{rotateX:tilt,y}}>
        <div className="at-boardline"><span>Search plate</span><span>BST / 04 nodes</span></div>
        <BranchPlate path={route.slice(0,step+1)}/><figcaption>Fig. 02b <i>Traversal, after the Trees lesson.</i></figcaption>
      </motion.figure><div className="at-operation"><div role="status" aria-atomic="true"><span>Step {step+1} / {route.length}</span><p>{description}</p></div>
      <div className="at-step-buttons"><button aria-label="Previous comparison" disabled={step===0} onClick={()=>setStep(s=>s-1)}><ArrowLeft size={18}/></button><button aria-label={end?'Restart search':'Next comparison'} onClick={()=>setStep(s=>end?0:s+1)}>{end?'Restart':<>Next <ArrowRight size={16}/></>}</button></div></div></div>
    </div></div>
  </section>;
}
