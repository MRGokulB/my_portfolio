import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

const MODES = [
  { id: 'studio', label: 'Studio' },
  { id: 'mesh', label: '3D Mesh' },
  { id: 'depth', label: 'Depth Map' },
];

const VERTEX_SHADER = `
  uniform sampler2D uDepth;
  uniform float uRelief;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vElev;

  void main() {
    vUv = uv;
    float d = texture2D(uDepth, uv).r;
    vElev = d;
    vec3 displaced = position;
    displaced.z += d * uRelief;
    displaced.x += uPointer.x * d * 0.045;
    displaced.y += uPointer.y * d * 0.045;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uPhoto;
  uniform sampler2D uDepth;
  uniform float uMode;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vElev;

  void main() {
    vec2 shiftUv = vUv - uPointer * (vElev - 0.35) * 0.028;
    vec2 clampedUv = clamp(shiftUv, vec2(0.002), vec2(0.998));
    vec4 photo = texture2D(uPhoto, clampedUv);
    float d = texture2D(uDepth, clampedUv).r;

    vec3 lightDir = normalize(vec3(uPointer.x * 0.8 + 0.25, uPointer.y * 0.6 + 0.35, 1.0));
    float dx = texture2D(uDepth, clampedUv + vec2(0.004, 0.0)).r - d;
    float dy = texture2D(uDepth, clampedUv + vec2(0.0, 0.004)).r - d;
    vec3 normal = normalize(vec3(-dx * 8.0, -dy * 8.0, 1.0));
    float rim = pow(1.0 - max(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0), 2.2);
    float spec = pow(max(dot(normal, lightDir), 0.0), 12.0);

    if (uMode > 1.5) {
      vec3 low = vec3(0.08, 0.1, 0.12);
      vec3 mid = vec3(0.36, 0.74, 0.8);
      vec3 hi = vec3(0.95, 0.34, 0.2);
      vec3 ramp = mix(low, mid, smoothstep(0.0, 0.55, d));
      ramp = mix(ramp, hi, smoothstep(0.55, 1.0, d));
      gl_FragColor = vec4(ramp + spec * 0.18, 1.0);
      return;
    }

    vec3 lit = photo.rgb * (1.1 + spec * 0.2) + vec3(0.92, 0.36, 0.22) * (rim * 0.28);
    gl_FragColor = vec4(lit, 1.0);
  }
`;

export default function PortraitDepth3D() {
  const reducedMotion = useReducedMotion();
  const mountRef = useRef(null);
  const [mode, setMode] = useState('studio');
  const [fallback, setFallback] = useState(false);

  const stateRef = useRef({
    mode: 'studio',
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    inView: true,
  });

  useEffect(() => {
    stateRef.current.mode = mode;
  }, [mode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || reducedMotion) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallback(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 20);
    camera.position.set(0, 0, 2.55);

    const loader = new THREE.TextureLoader();
    const base = import.meta.env.BASE_URL;
    const photoTex = loader.load(`${base}profile.jpg`);
    photoTex.colorSpace = THREE.SRGBColorSpace;
    const depthTex = loader.load(`${base}assets/profile-depth.png`);

    const uniforms = {
      uPhoto: { value: photoTex },
      uDepth: { value: depthTex },
      uRelief: { value: 0.24 },
      uMode: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const geo = new THREE.PlaneGeometry(1.12, 1.5, 56, 75);
    const shaderMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    });
    const wireMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: `
        uniform float uMode;
        varying float vElev;
        void main() {
          vec3 col = mix(vec3(0.28, 0.34, 0.38), vec3(0.92, 0.32, 0.18), smoothstep(0.15, 0.9, vElev));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      wireframe: true,
    });

    const mesh = new THREE.Mesh(geo, shaderMat);
    scene.add(mesh);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let raf = 0;
    const renderLoop = () => {
      const st = stateRef.current;
      st.curX += (st.targetX - st.curX) * 0.09;
      st.curY += (st.targetY - st.curY) * 0.09;

      uniforms.uPointer.value.set(st.curX, st.curY);
      uniforms.uMode.value = st.mode === 'depth' ? 2 : 0;
      mesh.material = st.mode === 'mesh' ? wireMat : shaderMat;
      mesh.rotation.y = st.curX * 0.22;
      mesh.rotation.x = -st.curY * 0.16;

      renderer.render(scene, camera);
      if (st.inView) raf = requestAnimationFrame(renderLoop);
      else raf = 0;
    };

    const io = new IntersectionObserver(
      (entries) => {
        stateRef.current.inView = entries[0].isIntersecting;
        if (stateRef.current.inView && !raf) raf = requestAnimationFrame(renderLoop);
      },
      { threshold: 0.05 }
    );
    io.observe(container);
    raf = requestAnimationFrame(renderLoop);

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      geo.dispose();
      shaderMat.dispose();
      wireMat.dispose();
      photoTex.dispose();
      depthTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  const onPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    stateRef.current.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const onPointerLeave = () => {
    stateRef.current.targetX = 0;
    stateRef.current.targetY = 0;
  };

  return (
    <div className="portrait-3d-wrap">
      <div
        ref={mountRef}
        className="portrait-3d-canvas"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {(reducedMotion || fallback) && (
          <img
            src={`${import.meta.env.BASE_URL}profile.jpg`}
            alt="Gangaprasad Boddawar"
            width="896"
            height="1200"
          />
        )}
      </div>

      {!reducedMotion && !fallback && (
        <div className="portrait-mode-bar" role="group" aria-label="3D portrait render mode">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              className={mode === m.id ? 'is-active' : ''}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
