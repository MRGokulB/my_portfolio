// Public interface for the V6 scene. The complete renderer is authored by the coordinator.
// Props: activeStage (0..3), onStageChange(index), reducedMotion?, scrollProgress?.
export default function PathSculpture({ activeStage = 0, onStageChange }) {
  return <div className="path-sculpture" data-stage={activeStage}>
    <svg viewBox="0 0 900 420" role="img" aria-label="Illustrative document path through extraction, retrieval, durable jobs and PDF compilation">
      <defs><linearGradient id="path-silver" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".5" stopColor="#c5ccd8"/><stop offset="1" stopColor="#f1f4f9"/></linearGradient></defs>
      <ellipse cx="450" cy="335" rx="345" ry="40" fill="#17243a" opacity=".06"/>
      {[150,350,550,750].map((x,i)=><g key={x} transform={`translate(${x} 210) skewY(-12)`}>
        <rect x="-62" y="-125" width="124" height="250" rx="48" fill="none" stroke="url(#path-silver)" strokeWidth={i===activeStage?30:23}/>
      </g>)}
      <path d="M50 242 C180 100 225 290 350 214 S570 145 750 205 Q820 250 868 164" fill="none" stroke="#244bef" strokeWidth="22" strokeLinecap="round"/>
    </svg>
    <div className="path-sculpture-stages" aria-label="Process stages">{['Extract','Retrieve','Queue','Compile'].map((name,i)=><button type="button" key={name} aria-pressed={activeStage===i} onClick={()=>onStageChange?.(i)}>{name}</button>)}</div>
  </div>;
}
