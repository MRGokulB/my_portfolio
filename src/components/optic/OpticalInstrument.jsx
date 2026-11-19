import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import '../../styles/optic-instrument.css';

const Scene=lazy(()=>import('./InstrumentScene'));
const plates=['interface','logic','delivery'];
class InstrumentBoundary extends Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  componentDidCatch(){this.props.onFailure();}
  render(){return this.state.failed?null:this.props.children;}
}
export default function OpticalInstrument({mode=0,progress}){
  const reduced=useReducedMotion();
  const ref=useRef(null);
  const [eligible,setEligible]=useState(false);
  const [visible,setVisible]=useState(false);
  const [activated,setActivated]=useState(false);
  const [failed,setFailed]=useState(false);
  const [ready,setReady]=useState(false);
  const onReady=useCallback(()=>setReady(true),[]);
  const onFailure=useCallback(()=>setFailed(true),[]);
  useEffect(()=>{
    const media=matchMedia('(min-width: 761px)');
    const sync=()=>{setEligible(media.matches);if(!media.matches)setReady(false);}; sync();
    media.addEventListener('change',sync);
    const observer=new IntersectionObserver(([entry])=>{setVisible(entry.isIntersecting);if(entry.isIntersecting)setActivated(true);});
    observer.observe(ref.current);
    return ()=>{observer.disconnect();media.removeEventListener('change',sync);};
  },[]);
  const live=activated&&eligible&&!failed&&!reduced;
  return <figure className="op-instrument" ref={ref} data-mode={mode} data-renderer={live&&ready?'webgl':'plate'} aria-label={'Optical bench focused on '+plates[mode]}>
    <div className="op-viewport">
      <img className="op-still" src={`${import.meta.env.BASE_URL}assets/optic/bench-${plates[mode]}.webp`} alt="" width="1200" height="736" fetchPriority="high"/>
      {live && <div className="op-render" aria-hidden="true"><InstrumentBoundary onFailure={onFailure}><Suspense fallback={null}><Scene mode={mode} progress={progress} visible={visible} onReady={onReady} onFailure={onFailure}/></Suspense></InstrumentBoundary></div>}
    </div>
    <figcaption><span>Emitter</span><i aria-hidden="true"/><span>Lens assembly</span><i aria-hidden="true"/><span>Receiver</span></figcaption>
  </figure>;
}
