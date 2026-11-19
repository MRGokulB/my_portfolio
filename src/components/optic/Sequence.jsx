import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ScanLine } from 'lucide-react';
import { archiveProjects } from '../../data/archivePortfolio';
import '../../styles/optic-sequence.css';

const imageRoot=import.meta.env.BASE_URL+'assets/cinema/';
const studies=[
  {slug:'javascript-universe',title:'Two names. One object.',type:'Interface',pictures:['js-light-lesson','js-light-detail'],caption:'Step 3 · assigning a reference',detail:'Follow the two arrows. Both user and alias lead to the same object in this memory model.',intro:'A line of code sits beside a model of memory. Step through the lesson to see why assigning an object to another name does not copy it.'},
  {slug:'dsa-universe',title:'The next branch.',type:'Logic',pictures:['dsa-light-lesson','dsa-light-detail'],caption:'Step 2 · searching for 40',detail:'The current node is 30. Since 40 is larger, the next comparison is on the right.',intro:'A search tree makes sense one decision at a time. The diagram keeps the current node in view while the explanation tells the learner where to go next.'},
  {slug:'enclavia',title:'Behind the interface.',type:'Delivery',pictures:['enclavia-showcase','enclavia-platform'],caption:'Public product site · Intelligence OS',detail:'This public page introduces customer control over data and AI. Behind it, prerendered content and an Nginx container on Cloud Run deliver the frontend.',intro:'The public site explains an enterprise AI platform. My work runs from the React interface to how its pages are built, served and found.'}
].map(record=>({...record,project:archiveProjects.find(p=>p.slug===record.slug)}));

export default function Sequence({initialMode=0}){
  const [selected,setSelected]=useState(initialMode);
  const [detail,setDetail]=useState(false);
  const reduced=useReducedMotion(), plate=studies[selected];
  return <section className="os" aria-labelledby="os-title">
    <div className="os-top"><span>Observations / 01—03</span><Link to="/works">All {archiveProjects.length} projects <ArrowUpRight size={16}/></Link></div>
    <div className="os-title-row"><h2 id="os-title">Under <em>study.</em></h2><p>Three projects, each opened at a decision you can inspect.</p></div>
    <div className="os-layout">
      <div className="os-menu" role="group" aria-label="Choose a project to inspect">{studies.map(({project,type},index)=><button type="button" key={project.slug} onClick={()=>{setSelected(index);setDetail(false)}} aria-pressed={index===selected}><span>0{index+1}</span><b>{project.title}</b><small>{type}</small></button>)}</div>
      <div className="os-evidence">
        <div className="os-mount">
          <Link to={plate.project.href} aria-label={'Read the '+plate.project.title+' case study'}>
            <motion.img key={plate.slug+detail} initial={reduced?false:{opacity:.55,clipPath:'inset(0 0 5% 0)'}} animate={{opacity:1,clipPath:'inset(0 0 0% 0)'}} transition={{duration:reduced?0:.32}} src={imageRoot+plate.pictures[Number(detail)]+'.webp'} width="1440" height="900" alt={detail?plate.detail:plate.project.imageAlt} loading="lazy"/>
          </Link>
          <div className="os-scale" aria-hidden="true"><i/><span>0{selected+1} : {detail?'DETAIL':'OVERVIEW'}</span></div>
        </div>
        <div className="os-bar"><span>{plate.caption}</span><button type="button" aria-pressed={detail} onClick={()=>setDetail(!detail)}><ScanLine size={16}/>{detail?'Show overview':'Inspect detail'}</button></div>
        <div className="os-note" aria-live="polite"><h3>{plate.title}</h3><div><p>{detail?plate.detail:plate.intro}</p><Link to={plate.project.href}>Read case study <ArrowUpRight size={16}/></Link></div></div>
      </div>
    </div>
  </section>;
}
