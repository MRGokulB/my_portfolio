import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { CanvasTexture, DoubleSide, LatheGeometry, PMREMGenerator, SRGBColorSpace, Vector2 } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const halfTurn = Math.PI / 2;
const turn = 2 * Math.PI;
const patinas = ['#c65a3e', '#41897d', '#b28542'];
const modes = ['INPUT', 'LOGIC', 'OUTPUT'];

function makePrint(draw, width = 512, height = width) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 2;
  return texture;
}

function ringPrint(context, size) {
  context.translate(size/2,size/2);
  context.strokeStyle = '#24231f';
  context.font = '600 13px monospace';
  context.textAlign = 'center';
  context.fillStyle = '#2d2924';
  for (let mark = 0; mark < 80; mark++) {
    context.save();
    context.rotate(mark * turn / 80);
    context.lineWidth = mark % 5 ? 1 : 2;
    context.beginPath(); context.moveTo(0,-243); context.lineTo(0, mark%5 ? -235 : -226); context.stroke();
    context.restore();
  }
  const text = 'G.B.    /    OPTICAL SYSTEM    /    SERIES 09';
  [...text].forEach((letter,index) => {
    context.save(); context.rotate((index - text.length/2)*.054);
    context.fillText(letter,0,-211); context.restore();
  });
  context.fillStyle='#a83f2a'; context.fillRect(-3,213,6,22);
}

function sensorPrint(context, width, height, mode) {
  context.fillStyle = '#18191c'; context.fillRect(0,0,width,height);
  context.strokeStyle = '#353a3b'; context.lineWidth = 1;
  for (let interval = 0; interval < width; interval += 24) {
    context.beginPath(); context.moveTo(interval,0); context.lineTo(interval,height); context.stroke();
    context.beginPath(); context.moveTo(0,interval); context.lineTo(width,interval); context.stroke();
  }
  context.strokeStyle = ['#f0a78a','#a3ddcc','#f8d493'][mode]; context.fillStyle=context.strokeStyle; context.lineWidth = 5;
  if(mode===0){
    context.strokeRect(70,65,196,115); context.fillRect(72,86,191,4);
    context.fillRect(88,108,38,54); context.fillRect(146,113,92,5); context.fillRect(146,137,68,5);
  } else if(mode===1){
    for(const row of [80,156]){context.strokeRect(47,row-12,52,24); context.beginPath();context.moveTo(99,row);context.bezierCurveTo(148,row,146,116,204,116);context.stroke();}
    context.strokeRect(205,95,52,42);
  } else {
    context.beginPath(); context.moveTo(43,128); context.lineTo(97,128); context.lineTo(123,75); context.lineTo(146,169); context.lineTo(170,101); context.lineTo(193,128); context.lineTo(275,128); context.stroke();
  }
  context.fillStyle = '#f1efe6'; context.font='16px monospace';context.fillText('0'+(mode+1)+'  /  '+modes[mode],24,224);
}

function RailsPrint(context,width,height) {
  context.fillStyle='#282728';context.fillRect(0,0,width,height);
  context.fillStyle='#dbd6c9';context.font='17px monospace';
  for(let tick=0;tick<70;tick++){
    const pos=18+tick*(width-35)/69;
    context.fillRect(pos,0,tick%5?1:2,tick%5?8:16);
    if(tick%10===0)context.fillText(String(tick).padStart(2,'0'),pos,37);
  }
  context.fillStyle='#de7252';context.fillRect(width*.42,0,7,17);
}

function LathedRing({radius, width, bore, color, x=0, knurl=false, roughness=.32}) {
  const geometry = useMemo(()=>{
    const bevel = Math.min(.045, width/4);
    const profile = [[bore,-width/2],[radius-bevel,-width/2],[radius,-width/2+bevel],[radius,width/2-bevel],[radius-bevel,width/2],[bore,width/2],[bore,-width/2]].map(([r,y])=>new Vector2(r,y));
    const segments=knurl?288:96;
    const geo=new LatheGeometry(profile,segments);
    if(knurl){
      const pos=geo.attributes.position;
      for(let vertex=0;vertex<pos.count;vertex++){
        const ring=vertex%profile.length, slice=Math.floor(vertex/profile.length);
        if(ring===2||ring===3){
          const factor=1-(slice%2)*.018;
          pos.setXYZ(vertex,pos.getX(vertex)*factor,pos.getY(vertex),pos.getZ(vertex)*factor);
        }
      }
      geo.computeVertexNormals();
    }
    return geo;
  },[bore,knurl,radius,width]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  return <mesh geometry={geometry} position-x={x} rotation-z={-halfTurn} castShadow receiveShadow>
    <meshStandardMaterial color={color} metalness={.75} roughness={roughness} side={DoubleSide}/>
  </mesh>;
}

function Rod({from=0,y=0,z=0,radius=.05,length=1,color='#888c89',axis='x'}) {
  return <mesh position={[from,y,z]} rotation-z={axis==='x'?-halfTurn:0} castShadow>
    <cylinderGeometry args={[radius,radius,length,32]}/><meshStandardMaterial color={color} metalness={.82} roughness={.3}/>
  </mesh>;
}
function Block({position,size,color='#393b39',metal=.45}) {
  return <mesh position={position} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} metalness={metal} roughness={.36}/></mesh>;
}
function Support({top=-.75}) {
  return <>
    <Block position={[0,-1.25,0]} size={[.48,.18,.88]} color="#565652"/>
    <Rod y={(-1.16+top)/2} axis="y" radius={.092} length={top+1.16}/>
    <Rod y={-1.12} axis="y" radius={.14} length={.12} color="#9a895e"/>
  </>;
}

function Optics({mode,progress,visible,onReady,onFailure}) {
  const {gl, scene, camera, size, invalidate} = useThree();
  const body=useRef(null), front=useRef(null), sensor=useRef(null), iris=useRef(null), beam=useRef(null);
  const target = useRef(0);
  const textures=useMemo(()=> ({
    ring:makePrint(ringPrint),
    ruler:makePrint(RailsPrint,1024,48),
    sensors:[0,1,2].map(index=>makePrint((ctx,w,h)=>sensorPrint(ctx,w,h,index),320,242)),
  }),[]);
  useEffect(()=>()=>{textures.ring.dispose();textures.ruler.dispose();textures.sensors.forEach(texture=>texture.dispose());},[textures]);
  useLayoutEffect(()=>{
    camera.zoom = Math.min(size.width/6.85, size.height/3.95);
    camera.lookAt(0,-.20,0);camera.updateProjectionMatrix();invalidate();
  },[camera,size.width,size.height,invalidate]);
  useEffect(()=>{
    const room=new RoomEnvironment();
    const generator=new PMREMGenerator(gl);
    const studio=generator.fromScene(room,.025);
    scene.environment=studio.texture;
    scene.environmentIntensity=.8;
    generator.dispose();room.dispose();invalidate();
    onReady();
    const canvas=gl.domElement;
    canvas.addEventListener('webglcontextlost',onFailure);
    return ()=>{canvas.removeEventListener('webglcontextlost',onFailure);scene.environment=null;studio.dispose();};
  },[gl,scene,invalidate,onReady,onFailure]);
  useEffect(()=>{
    const update=(value)=>{target.current=Math.max(0,Math.min(1,value||0));if(visible&&!document.hidden)invalidate();};
    update(progress?.get?.()||0);
    return progress?.on?.('change',update);
  },[progress,visible,invalidate]);
  useEffect(()=>{if(visible)invalidate();},[mode,visible,invalidate]);

  useFrame((_,delta)=>{
    if(!body.current||!visible||document.hidden)return;
    const k=1-Math.exp(-Math.min(delta,.05)*11);
    const advance=target.current;
    const values=[
      [body.current.rotation,'y',.05-advance*.2],
      [front.current.position,'x',[.52,.90,.32][mode]+advance*.16],
      [sensor.current.position,'x',[2.22,2.46,2.63][mode]],
      [iris.current.rotation,'x',[.04,.40,.79][mode]+advance*.09],
      [beam.current.scale,'x',[1.0,1.17,1.28][mode]],
    ];
    let settling=false;
    for(const [state,key,want] of values){
      const difference=want-state[key];
      if(Math.abs(difference)>.0007){state[key]+=difference*k;settling=true;}else state[key]=want;
    }
    if(settling)invalidate();
  });
  return <>
    <hemisphereLight args={['#fff9ee','#b9b1ac',1.25]}/>
    <directionalLight position={[-3,6,4]} color="#ffebcf" intensity={3.3} castShadow shadow-mapSize={[1024,1024]} shadow-normalBias={.025} shadow-bias={-.0003} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={4} shadow-camera-bottom={-4}/>
    <directionalLight position={[4,1.5,-4]} intensity={2.2} color="#c7e2e3"/>
    <group ref={body}>
      <mesh rotation-x={-halfTurn} position-y={-1.60} receiveShadow><planeGeometry args={[24,24]}/><shadowMaterial transparent opacity={.16}/></mesh>
      {[-.43,.43].map(z=><Rod key={z} z={z} from={-.02} y={-1.37} radius={.076} length={6.04}/>)}
      {[-2.52,2.49].map(x=><Block key={x} position={[x,-1.48,0]} size={[.48,.22,1.18]} color="#403e3d"/>)}
      <mesh position={[0,-1.40,.50]}><planeGeometry args={[5.98,.17]}/><meshStandardMaterial map={textures.ruler} roughness={.6}/></mesh>
      <group position-x={-2.15}>
        <Support top={-.44}/>
        <LathedRing radius={.63} width={.85} bore={.44} color="#3e3b39" knurl/>
        <LathedRing radius={.65} width={.09} bore={.45} color="#ad8360" x={.44}/>
        <mesh position-x={.45} rotation-y={halfTurn}><circleGeometry args={[.44,64]}/><meshStandardMaterial color="#ecd4a8" emissive="#d48240" emissiveIntensity={.24}/></mesh>
      </group>
      <group position-x={-.76}>
        <Support top={-.9}/>
        <LathedRing radius={1.11} width={.34} bore={.73} color="#686965" knurl/>
        <LathedRing radius={1.12} width={.075} bore={.82} color="#c8b58d" x={.20}/>
        <LathedRing radius={.86} width={.09} bore={.71} color="#363b39" x={.205}/>
        <mesh position-x={.244} rotation-y={halfTurn}><planeGeometry args={[2.21,2.21]}/><meshBasicMaterial map={textures.ring} transparent depthWrite={false} polygonOffset polygonOffsetFactor={-1}/></mesh>
        <group ref={iris}>
          {Array.from({length:8},(_,index)=><group key={index} rotation-x={index*turn/8}>
            <mesh position={[.05,.46,0]} rotation={[0,halfTurn,.68]}><circleGeometry args={[.34,3,0,turn]}/><meshStandardMaterial color={index%2?'#403f3b':'#57534a'} metalness={.72} roughness={.33} side={DoubleSide}/></mesh>
          </group>)}
        </group>
      </group>
      <group ref={front} position-x={.52}>
        <Support top={-.72}/>
        <LathedRing radius={.93} width={.17} bore={.81} color="#a9a59a"/>
        <LathedRing radius={.92} width={.05} bore={.83} color="#626768" x={.10}/>
        <mesh scale={[.14,.815,.815]}><sphereGeometry args={[1,64,32]}/><meshPhysicalMaterial color="#8fcac3" metalness={.18} roughness={.13} clearcoat={1} iridescence={.68} transparent opacity={.63} depthWrite={false}/></mesh>
      </group>
      <group ref={beam} position-x={-1.77}>
        <mesh rotation-z={-halfTurn} position-x={1.75}><cylinderGeometry args={[.12,.23,3.50,40,1,true]}/><meshBasicMaterial color={patinas[mode]} transparent opacity={.15} depthWrite={false} side={DoubleSide}/></mesh>
        <Rod from={1.75} length={3.50} radius={.011} color={patinas[mode]}/>
      </group>
      <group ref={sensor} position-x={2.22}>
        <Support top={-.42}/>
        <Block position={[0,0,0]} size={[.20,.94,1.12]} color="#292b2b"/>
        <mesh rotation-y={halfTurn} position-x={.105}><planeGeometry args={[.99,.77]}/><meshBasicMaterial map={textures.sensors[mode]} toneMapped={false}/></mesh>
        <Block position={[0,.48,0]} size={[.21,.025,.96]} color={patinas[mode]}/>
      </group>
    </group>
  </>;
}

export default function InstrumentScene(props) {
  return <Canvas orthographic shadows frameloop="demand" dpr={[1,1.5]}
    camera={{position:[5,2.8,8.5],zoom:95,near:.1,far:50}}
    gl={{alpha:true,antialias:true,powerPreference:'low-power'}}
    fallback={null}
    style={{width:'100%',height:'100%',pointerEvents:'none'}}>
    <Optics {...props}/>
  </Canvas>;
}
