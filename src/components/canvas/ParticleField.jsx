import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleField = ({ count = 2000 }) => {
  const points = useRef();
  const particleVelocities = useRef([]);

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    particleVelocities.current = [];
    
    for (let i = 0; i < count; i++) {
      // Spread particles in a large sphere
      const radius = Math.random() * 25 + 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      positions.set([x, y, z], i * 3);
      
      // Create gradient colors (blue to cyan to purple)
      const colorChoice = Math.random();
      let color;
      if (colorChoice < 0.33) {
        color = new THREE.Color('#3b82f6'); // Blue
      } else if (colorChoice < 0.66) {
        color = new THREE.Color('#06b6d4'); // Cyan
      } else {
        color = new THREE.Color('#8b5cf6'); // Purple
      }
      
      colors.set([color.r, color.g, color.b], i * 3);
      
      // Varying particle sizes
      sizes[i] = Math.random() * 0.08 + 0.02;
      
      // Random velocities for organic movement
      particleVelocities.current.push({
        x: (Math.random() - 0.5) * 0.002,
        y: (Math.random() - 0.5) * 0.002,
        z: (Math.random() - 0.5) * 0.002,
      });
    }
    
    return { positions, colors, sizes };
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      const time = state.clock.elapsedTime;
      
      // Slow global rotation
      points.current.rotation.y = time * 0.03;
      points.current.rotation.x = Math.sin(time * 0.02) * 0.1;
      
      // Animate individual particles
      const positions = points.current.geometry.attributes.position.array;
      
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const velocity = particleVelocities.current[i];
        
        // Apply velocity
        positions[i3] += velocity.x;
        positions[i3 + 1] += velocity.y;
        positions[i3 + 2] += velocity.z;
        
        // Wave motion
        positions[i3 + 1] += Math.sin(time * 0.5 + positions[i3] * 0.1) * 0.005;
        
        // Boundary checking - wrap around
        const distance = Math.sqrt(
          positions[i3] ** 2 + 
          positions[i3 + 1] ** 2 + 
          positions[i3 + 2] ** 2
        );
        
        if (distance > 35) {
          // Reset particle to center with slight randomness
          const scale = 10;
          positions[i3] = (Math.random() - 0.5) * scale;
          positions[i3 + 1] = (Math.random() - 0.5) * scale;
          positions[i3 + 2] = (Math.random() - 0.5) * scale;
        }
      }
      
      points.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

export default ParticleField;