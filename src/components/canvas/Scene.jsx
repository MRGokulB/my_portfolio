import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Environment, Sparkles } from '@react-three/drei';
import { Suspense } from 'react';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import FloatingShapes from './FloatingShapes';
import ParticleField from './ParticleField';
import * as THREE from 'three';

// Loading fallback component
const Loader = () => {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#3b82f6" wireframe />
    </mesh>
  );
};

const Scene = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        dpr={[1, 2]} // Adaptive pixel ratio for performance
      >
        {/* Enhanced Lighting Setup */}
        <ambientLight intensity={0.3} />
        
        {/* Key lights with colored gels */}
        <pointLight 
          position={[10, 10, 10]} 
          intensity={1.5} 
          color="#3b82f6" 
          distance={20}
          decay={2}
        />
        <pointLight 
          position={[-10, -10, -5]} 
          intensity={1} 
          color="#8b5cf6" 
          distance={20}
          decay={2}
        />
        <pointLight 
          position={[0, 15, -10]} 
          intensity={0.8} 
          color="#06b6d4" 
          distance={25}
          decay={2}
        />
        
        {/* Rim light for depth */}
        <spotLight
          position={[0, 10, -15]}
          angle={0.5}
          penumbra={1}
          intensity={0.5}
          color="#6366f1"
        />
        
        {/* Environment for subtle reflections */}
        <Environment preset="night" />
        
        {/* Enhanced Stars */}
        <Stars
          radius={150}
          depth={80}
          count={8000}
          factor={6}
          saturation={0}
          fade
          speed={0.5}
        />
        
        {/* Sparkles for extra magic */}
        <Sparkles
          count={100}
          scale={15}
          size={2}
          speed={0.3}
          opacity={0.4}
          color="#3b82f6"
        />
        
        {/* Main Content with Suspense boundary */}
        <Suspense fallback={<Loader />}>
          {/* Particle Field */}
          <ParticleField count={2000} />
          
          {/* Floating 3D Shapes */}
          <FloatingShapes />
        </Suspense>
        
        {/* Post-processing Effects */}
        <EffectComposer>
          <Bloom
            intensity={0.5}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
        
        {/* Subtle OrbitControls for depth perception */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.3}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 2.5}
          enableDamping
          dampingFactor={0.05}
        />
      </Canvas>
      
      {/* Overlay gradient for depth */}
      <div 
        className="fixed inset-0 pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(10, 10, 10, 0.8) 100%)'
        }}
      />
    </div>
  );
};

export default Scene;