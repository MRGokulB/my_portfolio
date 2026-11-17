import { Component,lazy,Suspense,useCallback,useEffect,useRef,useState } from 'react';
import { motion,useReducedMotion } from 'framer-motion';
import { useArchive } from './archiveState';
const Scene=lazy(()=>import('./FolioScene'));
class Boundary extends Component{state={failed:false};static getDerivedStateFromError(){return{failed:true};}componentDidCatch(){this.props.onFailure();}render(){return this.state.failed?null:this.props.children;}}
export default function FolioSurface({project,depth=false,priority=false,className=''}){
 const {lens}=useArchive(),reduced=useReducedMotion(),host=useRef(null),pointer=useRef({x:0,y:0}),invalidate=useRef(null);
 const [supported,setSupported]=useState(false),[compact,setCompact]=useState(true),[flat,setFlat]=useState(false),[optIn,setOptIn]=useState(false),[ready,setReady]=useState(false),[failed,setFailed]=useState(false),[visible,setVisible]=useState(true);
 useEffect(()=>{if(!depth)return;let gl;try{gl=document.createElement('canvas').getContext('webgl2');setSupported(Boolean(gl));}catch{setSupported(false);}finally{gl?.getExtension('WEBGL_lose_context')?.loseContext();}const media=matchMedia('(max-width:760px)');const resize=()=>setCompact(media.matches);resize();media.addEventListener('change',resize);const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'80px'});if(host.current)observer.observe(host.current);return()=>{observer.disconnect();media.removeEventListener('change',resize);};},[depth]);
 const onReady=useCallback(fn=>{invalidate.current=fn;setReady(true);},[]),onFailure=useCallback(()=>{setFailed(true);setReady(false);},[]);
 const webgl=depth&&supported&&!failed&&!reduced&&!flat&&(!compact||optIn),build=lens==='engineering';
 return <div ref={host} className={`folio-surface ${className}`} data-lens={lens} data-renderer={webgl&&ready?'webgl':'static'} onPointerMove={e=>{if(e.pointerType!=='mouse'||reduced)return;const rect=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-rect.left)/rect.width*2-1,y:(e.clientY-rect.top)/rect.height*2-1};invalidate.current?.();}} onPointerLeave={()=>{pointer.current={x:0,y:0};invalidate.current?.();}}>
  <motion.div className="folio-picture" initial={false} animate={{clipPath:build?'inset(0 0 0 66%)':'inset(0 0 0 0)',scale:build?1.04:1}} transition={{duration:reduced?0:.7,ease:[.76,0,.24,1]}}>
   {project.image?<img src={project.image} alt={project.imageAlt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} style={{opacity:webgl&&ready?0:1}}/>:<div className="folio-private-cover"><span>Private project</span><strong>{project.coverTitle||project.title}</strong></div>}
   {webgl&&<div className="folio-webgl" aria-hidden="true"><Boundary onFailure={onFailure}><Suspense fallback={null}><Scene project={project} pointer={pointer} visible={visible} onReady={onReady} onFailure={onFailure}/></Suspense></Boundary></div>}
  </motion.div>
  <motion.div className="folio-anatomy" initial={false} animate={{opacity:build?1:0,x:build?0:-20}} transition={{duration:reduced?0:.4,delay:build&&!reduced?.2:0}} aria-hidden={!build}>
   <span>My contribution / {project.title}</span><strong>{project.role}</strong><ol>{project.notes.map((note,index)=><li key={note}><span>0{index+1}</span>{note}</li>)}</ol><p>{project.delivery}</p>
  </motion.div>
  {depth&&supported&&!reduced&&!failed&&<button className="folio-depth-control" type="button" onClick={()=>{if(compact&&!optIn){setOptIn(true);setFlat(false);}else setFlat(value=>!value);}}>{webgl?'Use flat view':'Explore depth'} <span aria-hidden="true">↗</span></button>}
 </div>;
}
