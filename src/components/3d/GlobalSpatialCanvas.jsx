import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const GlobalSpatialCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let isVisible = true;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.4);
    fillLight.position.set(-5, -2, -3);
    scene.add(fillLight);

    const accentLight = new THREE.DirectionalLight(0xdc2626, 2.0);
    accentLight.position.set(3, -4, 2);
    scene.add(accentLight);

    const rimLight = new THREE.PointLight(0xffffff, 2.0, 20);
    rimLight.position.set(0, 6, 2);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.TorusKnotGeometry(1.05, 0.35, 140, 32, 2, 3);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xf4f4f5,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.9,
    });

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
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.y = Math.PI / 4;
    group.add(ring2);

    const particleCount = 140;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 10;
      particlePositions[i + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i + 2] = (Math.random() - 0.5) * 8;
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xdc2626,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const currentPos = { x: 1.6, y: 0.1, z: 0 };
    const targetPos = { x: 1.6, y: 0.1, z: 0 };
    let targetScale = 1.05;
    let currentScale = 1.05;

    const mouse = { x: 0, y: 0 };
    const mouseTarget = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleScroll = () => {
      const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollMax > 0 ? window.scrollY / scrollMax : 0;

      if (progress < 0.2) {
        targetPos.x = 1.7;
        targetPos.y = 0.1;
        targetPos.z = 0;
        targetScale = 1.05;
      } else if (progress < 0.45) {
        targetPos.x = -2.2;
        targetPos.y = -0.3;
        targetPos.z = -1.0;
        targetScale = 0.9;
      } else if (progress < 0.7) {
        targetPos.x = 2.1;
        targetPos.y = 0.0;
        targetPos.z = -0.6;
        targetScale = 0.95;
      } else if (progress < 0.9) {
        targetPos.x = -1.9;
        targetPos.y = -0.2;
        targetPos.z = -0.8;
        targetScale = 0.88;
      } else {
        targetPos.x = 0.0;
        targetPos.y = -0.7;
        targetPos.z = 0.4;
        targetScale = 1.15;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = clock.getDelta();

      mouse.x += (mouseTarget.x - mouse.x) * 0.05;
      mouse.y += (mouseTarget.y - mouse.y) * 0.05;

      currentPos.x += (targetPos.x - currentPos.x) * 0.05;
      currentPos.y += (targetPos.y - currentPos.y) * 0.05;
      currentPos.z += (targetPos.z - currentPos.z) * 0.05;
      currentScale += (targetScale - currentScale) * 0.05;

      group.position.set(currentPos.x, currentPos.y, currentPos.z);
      group.scale.set(currentScale, currentScale, currentScale);

      group.rotation.y += delta * 0.45;
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0.3 + mouse.y * 0.4, 0.05);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, mouse.x * 0.3, 0.05);

      ring.rotation.z += delta * 0.2;
      ring2.rotation.x += delta * 0.15;
      particles.rotation.y += delta * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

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
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
};

export default GlobalSpatialCanvas;
