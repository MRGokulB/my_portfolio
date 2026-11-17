import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { Color, MathUtils } from 'three';
import {
  makePortalGeometry,
  makeRibbonGeometry,
  traceCurve,
} from './pathGeometry';

function Model({
  activeStage,
  pointer,
  progress,
  visible,
  onReady,
  onFrame,
  onFailure,
}) {
  const group = useRef(),
    portals = useRef([]),
    marker = useRef();
  const position = useRef(0.1);
  const { invalidate, camera, size, gl } = useThree();
  const portal = useMemo(makePortalGeometry, []);
  const ribbon = useMemo(makeRibbonGeometry, []);
  const metal = useMemo(() => new Color('#c7cfdf'), []);
  const activeMetal = useMemo(() => new Color('#e7edf9'), []);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextlost', onFailure);
    return () => canvas.removeEventListener('webglcontextlost', onFailure);
  }, [gl, onFailure]);
  useEffect(() => {
    onReady(invalidate);
    return () => {
      portal.dispose();
      ribbon.dispose();
    };
  }, [invalidate, onReady, portal, ribbon]);
  useEffect(() => {
    invalidate();
  }, [activeStage, invalidate, visible]);
  useEffect(() => {
    const compact = size.width / size.height < 1.5;
    camera.position.set(
      compact ? 8.1 : 5.6,
      compact ? 4 : 2.8,
      compact ? 11.5 : 7.5,
    );
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    invalidate();
  }, [size.width, size.height, camera, invalidate]);
  useFrame((_, delta) => {
    if (!group.current || !visible) return;
    const ease = 1 - Math.exp(-Math.min(delta, 0.05) * 7);
    let error = 0;
    const approach = (object, property, target) => {
      object[property] = MathUtils.lerp(object[property], target, ease);
      error = Math.max(error, Math.abs(object[property] - target));
    };
    approach(
      group.current.rotation,
      'y',
      -0.2 + pointer.current.x * 0.1 + (activeStage - 1.5) * 0.035,
    );
    approach(
      group.current.rotation,
      'x',
      -0.025 + pointer.current.y * 0.035 + progress.current * 0.08,
    );
    approach(group.current.position, 'y', 0.12 - progress.current * 0.22);
    portals.current.forEach((mesh, index) => {
      if (!mesh) return;
      approach(mesh.position, 'y', index === activeStage ? 0.22 : 0);
      const scale = index === activeStage ? 1.075 : 0.97;
      approach(mesh.scale, 'x', scale);
      mesh.scale.y = mesh.scale.z = mesh.scale.x;
      mesh.material.color.lerp(
        index === activeStage ? activeMetal : metal,
        ease,
      );
    });
    position.current = MathUtils.lerp(
      position.current,
      0.15 + activeStage * 0.23,
      ease,
    );
    marker.current.position.copy(traceCurve.getPointAt(position.current));
    error = Math.max(
      error,
      Math.abs(position.current - (0.15 + activeStage * 0.23)),
    );
    onFrame(
      activeStage,
      portals.current.map((mesh) => mesh?.position.y || 0),
    );
    if (error > 0.0004) invalidate();
  });
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[1, 5, 4]} intensity={3.1} />
      <spotLight
        position={[-2, 7, 3]}
        angle={0.65}
        penumbra={1}
        intensity={55}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0003}
      />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={4}
          position={[0, 5, -3]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3}
          position={[-5, 2, 3]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[3, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#7292ff"
          position={[5, 0, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[3, 5, 1]}
        />
      </Environment>
      <group ref={group} position={[0, 0.12, 0]} rotation={[-0.025, -0.2, 0]}>
        {[-2.4, -0.8, 0.8, 2.4].map((x, index) => (
          <mesh
            key={x}
            ref={(element) => {
              portals.current[index] = element;
            }}
            geometry={portal}
            position={[x, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#c7cfdf"
              metalness={0.78}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.15}
              envMapIntensity={1.6}
            />
          </mesh>
        ))}
        <mesh geometry={ribbon} castShadow>
          <meshPhysicalMaterial
            color="#244cf0"
            metalness={0.25}
            roughness={0.24}
            clearcoat={1}
          />
        </mesh>
        <mesh ref={marker} position={[-2.4, 0.02, 0]} castShadow>
          <sphereGeometry args={[0.1, 24, 16]} />
          <meshStandardMaterial color="#fff" roughness={0.18} metalness={0.2} />
        </mesh>
        <group position={[3.8, 0.45, 0.06]} rotation={[0, -0.16, -0.12]}>
          <mesh castShadow>
            <boxGeometry args={[0.36, 0.5, 0.045]} />
            <meshStandardMaterial color="#f8faff" roughness={0.45} />
          </mesh>
          {[0.1, 0, -0.1].map((y) => (
            <mesh key={y} position={[0, y, 0.026]}>
              <boxGeometry args={[0.22, 0.025, 0.005]} />
              <meshBasicMaterial color="#244cf0" />
            </mesh>
          ))}
        </group>
      </group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.28, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 30]} />
        <shadowMaterial transparent opacity={0.12} />
      </mesh>
    </>
  );
}

export default function WholePathScene(props) {
  return (
    <Canvas
      shadows
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [5.6, 2.8, 7.5], fov: 32, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ touchAction: 'pan-y' }}
    >
      <Model {...props} />
    </Canvas>
  );
}
