import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { lensRadius } from './loupeMath';

// Camera looks straight down at the frame plane (z = 0), so the page stays
// undistorted while the barrel's wall reads in perspective as it travels.
const FOV = 16;
const DISTANCE = 1 / Math.tan(THREE.MathUtils.degToRad(FOV / 2)); // frame height = 2 units
const GLASS_Z = 0.3; // glass height in lens radii

function canvasTexture(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function useLoupeAssets() {
  const assets = useMemo(() => {
    const knurl = canvasTexture(1024, 32, (ctx, w, h) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 160; i++) {
        const x = (i / 160) * w;
        const g = ctx.createLinearGradient(x, 0, x + w / 160, 0);
        g.addColorStop(0, '#3a3a3a');
        g.addColorStop(0.5, '#f0f0f0');
        g.addColorStop(1, '#3a3a3a');
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, w / 160, h);
      }
    });
    knurl.colorSpace = THREE.NoColorSpace;
    knurl.wrapS = THREE.RepeatWrapping;
    const shadow = canvasTexture(256, 256, (ctx, w) => {
      const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
      g.addColorStop(0, 'rgba(20,16,12,0)');
      g.addColorStop(0.55, 'rgba(20,16,12,0)');
      g.addColorStop(0.66, 'rgba(20,16,12,0.3)');
      g.addColorStop(0.8, 'rgba(20,16,12,0.36)');
      g.addColorStop(0.9, 'rgba(20,16,12,0.12)');
      g.addColorStop(1, 'rgba(20,16,12,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, w);
    });
    const glint = canvasTexture(256, 256, (ctx, w) => {
      ctx.translate(w * 0.36, w * 0.3);
      ctx.rotate(-0.7);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.24);
      g.addColorStop(0, 'rgba(255,255,255,0.55)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.scale(1, 0.32);
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.24, 0, Math.PI * 2);
      ctx.fill();
    });
    const profile = [
      [1.0, 0.0],
      [1.3, 0.0],
      [1.34, 0.04],
      [1.34, 0.36],
      [1.3, 0.42],
      [1.07, 0.42],
      [1.02, 0.38],
      [1.0, GLASS_Z],
    ].map(([r, z]) => new THREE.Vector2(r, z));
    const barrel = new THREE.LatheGeometry(profile, 128).rotateX(Math.PI / 2);
    const band = new THREE.CylinderGeometry(1.346, 1.346, 0.24, 160, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.2);
    const wall = new THREE.CylinderGeometry(1.0, 1.0, GLASS_Z, 96, 1, true).rotateX(Math.PI / 2).translate(0, 0, GLASS_Z / 2);
    return { knurl, shadow, glint, barrel, band, wall };
  }, []);
  useEffect(
    () => () => Object.values(assets).forEach((item) => item.dispose()),
    [assets]
  );
  return assets;
}

// Studio reflections for the metal, generated locally (no network HDRs).
function StudioLight() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.03).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.9;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
      room.traverse((node) => {
        node.geometry?.dispose();
        node.material?.dispose();
      });
    };
  }, [gl, scene]);
  return null;
}

function Loupe({ x, y, open, aspect, onReady }) {
  const group = useRef(null);
  const tilt = useRef(null);
  const shadow = useRef(null);
  const materials = useRef([]);
  const readied = useRef(false);
  const { size, invalidate } = useThree();
  const assets = useLoupeAssets();

  useEffect(() => {
    const stop = [x, y, open].map((value) => value.on('change', () => invalidate()));
    return () => stop.forEach((off) => off());
  }, [x, y, open, invalidate]);

  useFrame(() => {
    const radius = (lensRadius(size.width) * 2) / size.height;
    const o = open.get();
    const scale = radius * (1 + o * 10);
    const px = (x.get() - 0.5) * 2 * aspect;
    const py = (0.5 - y.get()) * 2;
    const parallax = (DISTANCE - GLASS_Z * scale) / DISTANCE;
    group.current.position.set(px * parallax, py * parallax, 0);
    group.current.scale.setScalar(scale);
    shadow.current.position.set(px + radius * 0.24, py - radius * 0.3, 0.001);
    shadow.current.scale.setScalar(scale);
    const fade = Math.max(0, 1 - o * 1.6);
    materials.current.forEach((m) => {
      if (m) m.opacity = fade * (m.userData.base ?? 1);
    });
    shadow.current.material.opacity = fade;
    const vx = THREE.MathUtils.clamp(x.getVelocity?.() ?? 0, -3, 3);
    const vy = THREE.MathUtils.clamp(y.getVelocity?.() ?? 0, -3, 3);
    tilt.current.rotation.set(vy * 0.05, vx * 0.05, 0);
    if (!readied.current) {
      readied.current = true;
      requestAnimationFrame(onReady);
    }
  });

  const keep = (i) => (m) => {
    materials.current[i] = m;
    if (m) m.userData.base = m.opacity;
  };

  return (
    <>
      <mesh ref={shadow} renderOrder={1}>
        <planeGeometry args={[3.3, 3.3]} />
        <meshBasicMaterial map={assets.shadow} transparent depthWrite={false} />
      </mesh>
      <group ref={group}>
        <group ref={tilt}>
          <mesh geometry={assets.barrel} renderOrder={2}>
            <meshStandardMaterial ref={keep(0)} color="#dcd8cf" metalness={1} roughness={0.26} transparent />
          </mesh>
          <mesh geometry={assets.band} renderOrder={2}>
            <meshStandardMaterial
              ref={keep(1)}
              color="#c9c5bc"
              metalness={1}
              roughness={0.5}
              bumpMap={assets.knurl}
              bumpScale={0.012}
              transparent
            />
          </mesh>
          <mesh geometry={assets.wall} renderOrder={2}>
            <meshStandardMaterial ref={keep(2)} color="#2a2d2f" roughness={0.6} side={THREE.BackSide} transparent />
          </mesh>
          <mesh position={[0, 0, GLASS_Z]} renderOrder={3}>
            <circleGeometry args={[1, 96]} />
            <meshPhysicalMaterial
              ref={keep(3)}
              color="#ffffff"
              transparent
              opacity={0.08}
              roughness={0.04}
              clearcoat={1}
              clearcoatRoughness={0.04}
              envMapIntensity={1.8}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0, 0, GLASS_Z + 0.002]} renderOrder={4}>
            <planeGeometry args={[2, 2]} />
            <meshBasicMaterial ref={keep(4)} map={assets.glint} transparent depthWrite={false} />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function LoupeScene({ x, y, open, aspect, onReady, onLost }) {
  return (
    <Canvas
      className="specimen-canvas"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      aria-hidden="true"
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: FOV, position: [0, 0, DISTANCE], near: 0.1, far: 50 }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault();
          onLost();
        });
      }}
    >
      <StudioLight />
      <Loupe x={x} y={y} open={open} aspect={aspect} onReady={onReady} />
    </Canvas>
  );
}
