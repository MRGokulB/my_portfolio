import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const ArchitecturalCanvas = ({
  mode = 'chrome',
  interactive = true,
  className = '',
}) => {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const rotationVelocityRef = useRef({ x: 0, y: 0 });
  const manualRotationRef = useRef({ x: 0.3, y: 0.4 });
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const sceneRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let isVisible = true;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.8;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.8);
    fillLight.position.set(-5, -2, -3);
    scene.add(fillLight);

    const accentLight = new THREE.DirectionalLight(0xdc2626, 2.2);
    accentLight.position.set(3, -4, 2);
    scene.add(accentLight);

    const topRimLight = new THREE.PointLight(0xffffff, 2.5, 20);
    topRimLight.position.set(0, 6, 2);
    scene.add(topRimLight);

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.TorusKnotGeometry(1.05, 0.36, 160, 36, 2, 3);

    let material;
    if (mode === 'wireframe') {
      material = new THREE.MeshBasicMaterial({
        color: 0xdc2626,
        wireframe: true,
        transparent: true,
        opacity: 0.85,
      });
    } else if (mode === 'core') {
      material = new THREE.MeshStandardMaterial({
        color: 0x121316,
        metalness: 0.95,
        roughness: 0.1,
        emissive: 0xdc2626,
        emissiveIntensity: 0.15,
      });
    } else {
      material = new THREE.MeshPhysicalMaterial({
        color: 0xf4f4f5,
        metalness: 0.96,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 0.9,
      });
    }

    const mesh = new THREE.Mesh(geometry, material);
    group.add(mesh);

    const ringGeometry = new THREE.TorusGeometry(2.1, 0.015, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xdc2626,
      transparent: true,
      opacity: 0.45,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 3;
    group.add(ring);

    const ring2Geometry = new THREE.TorusGeometry(2.35, 0.012, 16, 100);
    const ring2Material = new THREE.MeshBasicMaterial({
      color: 0x121316,
      transparent: true,
      opacity: 0.25,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.y = Math.PI / 4;
    group.add(ring2);

    const particleCount = 120;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 8;
      particlePositions[i + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i + 2] = (Math.random() - 0.5) * 6;
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xdc2626,
      size: 0.035,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    intersectionObserver.observe(container);

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseTargetRef.current = { x: x * 0.4, y: y * 0.4 };
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = clock.getDelta();

      manualRotationRef.current.y += rotationVelocityRef.current.y;
      manualRotationRef.current.x += rotationVelocityRef.current.x;
      rotationVelocityRef.current.x *= 0.95;
      rotationVelocityRef.current.y *= 0.95;

      const autoSpeed = mode === 'wireframe' ? 0.35 : 0.45;
      group.rotation.y += delta * autoSpeed;

      group.rotation.x = THREE.MathUtils.lerp(
        group.rotation.x,
        manualRotationRef.current.x + mouseTargetRef.current.y,
        0.05
      );
      group.rotation.z = THREE.MathUtils.lerp(
        group.rotation.z,
        mouseTargetRef.current.x * 0.5,
        0.05
      );

      ring.rotation.z += delta * 0.2;
      ring2.rotation.x += delta * 0.15;
      particles.rotation.y += delta * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    sceneRef.current = { scene, renderer, geometry, material };

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      geometry.dispose();
      material.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      ring2Geometry.dispose();
      ring2Material.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, interactive]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const deltaX = (e.clientX - dragStartRef.current.x) * 0.008;
    const deltaY = (e.clientY - dragStartRef.current.y) * 0.008;

    manualRotationRef.current.y += deltaX;
    manualRotationRef.current.x += deltaY;

    rotationVelocityRef.current = { x: deltaY * 0.4, y: deltaX * 0.4 };
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handlePointerMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`relative w-full h-full cursor-grab active:cursor-grabbing select-none ${className}`}
    />
  );
};

export default ArchitecturalCanvas;
