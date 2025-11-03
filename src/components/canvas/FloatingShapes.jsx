import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Torus, Box, Octahedron, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ position, geometry, speed, scale, color, distortion }) => {
  const meshRef = useRef();
  const initialPosition = useRef(position);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      
      // Multi-axis rotation with different speeds
      meshRef.current.rotation.x = time * speed * 0.3;
      meshRef.current.rotation.y = time * speed * 0.5;
      meshRef.current.rotation.z = time * speed * 0.2;
      
      // Complex floating motion (figure-8 pattern)
      meshRef.current.position.x = initialPosition.current[0] + Math.sin(time * speed * 1.5) * 0.8;
      meshRef.current.position.y = initialPosition.current[1] + Math.sin(time * speed * 2) * 0.6;
      meshRef.current.position.z = initialPosition.current[2] + Math.cos(time * speed * 1.2) * 0.4;
      
      // Subtle scale pulsing
      const pulseFactor = 1 + Math.sin(time * speed * 3) * 0.05;
      meshRef.current.scale.setScalar(scale * pulseFactor);
    }
  });

  const renderGeometry = () => {
    const materialProps = {
      color,
      distort: distortion,
      speed: 1.5,
      roughness: 0.1,
      metalness: 0.9,
      emissive: color,
      emissiveIntensity: 0.2,
    };

    switch (geometry) {
      case 'sphere':
        return (
          <Sphere args={[1, 64, 64]}>
            <MeshDistortMaterial {...materialProps} />
          </Sphere>
        );
      case 'torus':
        return (
          <Torus args={[1, 0.4, 32, 100]}>
            <MeshDistortMaterial {...materialProps} />
          </Torus>
        );
      case 'box':
        return (
          <Box args={[1.5, 1.5, 1.5]}>
            <MeshDistortMaterial {...materialProps} />
          </Box>
        );
      case 'octahedron':
        return (
          <Octahedron args={[1.2, 0]}>
            <MeshDistortMaterial {...materialProps} />
          </Octahedron>
        );
      case 'icosahedron':
        return (
          <Icosahedron args={[1.1, 0]}>
            <MeshDistortMaterial {...materialProps} />
          </Icosahedron>
        );
      default:
        return null;
    }
  };

  return (
    <mesh ref={meshRef} position={position} castShadow>
      {renderGeometry()}
    </mesh>
  );
};

const FloatingShapes = () => {
  const shapes = [
    { geometry: 'sphere', position: [-6, 3, -8], speed: 0.15, scale: 1.2, color: '#3b82f6', distortion: 0.4 },
    { geometry: 'torus', position: [6, -2, -10], speed: 0.12, scale: 0.9, color: '#8b5cf6', distortion: 0.3 },
    { geometry: 'icosahedron', position: [-4, -4, -7], speed: 0.18, scale: 0.8, color: '#06b6d4', distortion: 0.5 },
    { geometry: 'octahedron', position: [7, 4, -9], speed: 0.14, scale: 1.0, color: '#14b8a6', distortion: 0.35 },
    { geometry: 'box', position: [0, -5, -12], speed: 0.1, scale: 0.7, color: '#ec4899', distortion: 0.6 },
    { geometry: 'sphere', position: [-7, 0, -11], speed: 0.13, scale: 0.85, color: '#6366f1', distortion: 0.45 },
    { geometry: 'torus', position: [4, 5, -8], speed: 0.16, scale: 0.75, color: '#0ea5e9', distortion: 0.4 },
    { geometry: 'icosahedron', position: [-2, 6, -10], speed: 0.11, scale: 0.95, color: '#a855f7', distortion: 0.38 },
  ];

  return (
    <group>
      {shapes.map((shape, index) => (
        <FloatingShape key={index} {...shape} />
      ))}
    </group>
  );
};

export default FloatingShapes;