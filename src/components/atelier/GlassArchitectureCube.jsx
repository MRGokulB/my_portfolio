import { useEffect, useRef, useState } from 'react';
import { Braces, Database, Pause, Play, Workflow } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';

const PRESETS = [
  {
    id: 'vermilion',
    label: 'Vermilion Core',
    core: [0.95, 0.32, 0.16],
    glass: [0.92, 0.72, 0.65],
    backLow: [0.065, 0.068, 0.075],
    backHigh: [0.125, 0.105, 0.108],
  },
  {
    id: 'glacier',
    label: 'Acrylic Frost',
    core: [0.36, 0.78, 0.85],
    glass: [0.76, 0.91, 0.94],
    backLow: [0.055, 0.07, 0.082],
    backHigh: [0.1, 0.135, 0.155],
  },
  {
    id: 'amber',
    label: 'Solar Silica',
    core: [0.96, 0.68, 0.22],
    glass: [0.96, 0.88, 0.74],
    backLow: [0.07, 0.065, 0.06],
    backHigh: [0.145, 0.125, 0.105],
  },
];

const PILLAR_ICONS = [Braces, Database, Workflow];

const VERTEX_SHADER = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform float uYaw;
uniform float uPitch;
uniform float uTime;
uniform vec3 uCore;
uniform vec3 uGlass;
uniform vec3 uBackLow;
uniform vec3 uBackHigh;

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float mapScene(vec3 p, out float coreDist) {
  p.xz *= rot2(uYaw);
  p.yz *= rot2(uPitch);

  coreDist = length(p) - 0.52;

  float d = 100.0;
  float gap = 0.44;
  for (int x = -1; x <= 1; x += 2) {
    for (int y = -1; y <= 1; y += 2) {
      for (int z = -1; z <= 1; z += 2) {
        vec3 offset = vec3(float(x), float(y), float(z)) * gap;
        vec3 q = p - offset;
        float twist = 0.08 * sin(uTime * 0.9 + float(x + y * 2 + z * 3));
        q.xz *= rot2(twist);
        d = min(d, sdRoundBox(q, vec3(0.32), 0.07));
      }
    }
  }
  return d;
}

vec3 calcNormal(vec3 p) {
  float unused;
  vec2 e = vec2(0.0025, 0.0);
  return normalize(vec3(
    mapScene(p + e.xyy, unused) - mapScene(p - e.xyy, unused),
    mapScene(p + e.yxy, unused) - mapScene(p - e.yxy, unused),
    mapScene(p + e.yyx, unused) - mapScene(p - e.yyx, unused)
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  vec3 ro = vec3(0.0, 0.15, 3.35);
  vec3 rd = normalize(vec3(uv, -1.65));

  vec3 bg = mix(uBackLow, uBackHigh, smoothstep(-0.6, 0.7, uv.y));
  float glowAura = exp(-dot(uv, uv) * 3.8);
  vec3 col = bg + uCore * (0.22 * glowAura);

  float t = 0.0;
  float minCore = 10.0;
  bool hit = false;
  float cDist = 10.0;

  for (int i = 0; i < 64; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p, cDist);
    minCore = min(minCore, cDist);
    if (d < 0.002) {
      hit = true;
      break;
    }
    if (t > 6.5) break;
    t += d * 0.9;
  }

  col += uCore * (0.55 * exp(-minCore * 3.6));

  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 viewDir = -rd;
    float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);

    vec3 keyDir = normalize(vec3(-0.65, 0.8, 0.55));
    vec3 rimDir = normalize(vec3(0.75, 0.3, -0.6));
    float diff = max(dot(n, keyDir), 0.0);
    float spec = pow(max(dot(reflect(-keyDir, n), viewDir), 0.0), 28.0);
    float rim = pow(max(dot(n, rimDir), 0.0), 3.0);

    float coreProximity = exp(-length(p) * 1.65);
    vec3 glassBody = mix(bg * 1.45, uGlass * 0.55, 0.52);
    vec3 internalLight = uCore * (coreProximity * 1.45);
    vec3 surface = glassBody * (0.45 + 0.65 * diff) + internalLight;
    surface += vec3(1.0, 0.97, 0.94) * (spec * 0.85 + fresnel * 0.62);
    surface += uGlass * (rim * 0.45);

    col = mix(col, surface, 0.9);
  }

  col = pow(max(col, 0.0), vec3(0.92));
  fragColor = vec4(col, 1.0);
}`;

export default function GlassArchitectureCube() {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const [presetIdx, setPresetIdx] = useState(0);
  const [activePillar, setActivePillar] = useState(0);
  const [paused, setPaused] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  const stateRef = useRef({
    yaw: 0.68,
    pitch: 0.42,
    dragging: false,
    lastX: 0,
    lastY: 0,
    inView: false,
    presetIdx: 0,
    paused: false,
  });

  useEffect(() => {
    stateRef.current.presetIdx = presetIdx;
  }, [presetIdx]);

  useEffect(() => {
    stateRef.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const gl = canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' });
    if (!gl) {
      setWebglReady(false);
      return;
    }

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uYaw = gl.getUniformLocation(prog, 'uYaw');
    const uPitch = gl.getUniformLocation(prog, 'uPitch');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uCore = gl.getUniformLocation(prog, 'uCore');
    const uGlass = gl.getUniformLocation(prog, 'uGlass');
    const uBackLow = gl.getUniformLocation(prog, 'uBackLow');
    const uBackHigh = gl.getUniformLocation(prog, 'uBackHigh');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(240, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(240, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const renderFrame = (now) => {
      const st = stateRef.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!st.dragging && !st.paused && !reducedMotion) {
        st.yaw += dt * 0.36;
        elapsed += dt;
      }

      const preset = PRESETS[st.presetIdx];
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uYaw, st.yaw);
      gl.uniform1f(uPitch, st.pitch);
      gl.uniform1f(uTime, elapsed);
      gl.uniform3fv(uCore, preset.core);
      gl.uniform3fv(uGlass, preset.glass);
      gl.uniform3fv(uBackLow, preset.backLow);
      gl.uniform3fv(uBackHigh, preset.backHigh);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (st.inView && (!st.paused || st.dragging) && !reducedMotion) {
        raf = requestAnimationFrame(renderFrame);
      } else {
        raf = 0;
      }
    };

    const kickRender = () => {
      last = performance.now();
      if (!raf) raf = requestAnimationFrame(renderFrame);
    };

    const io = new IntersectionObserver(
      (entries) => {
        stateRef.current.inView = entries[0].isIntersecting;
        if (stateRef.current.inView) kickRender();
      },
      { threshold: 0.05 }
    );
    io.observe(stage);
    kickRender();

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reducedMotion, presetIdx, paused]);

  const onPointerDown = (e) => {
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.yaw += dx * 0.008;
    stateRef.current.pitch = Math.max(-0.9, Math.min(0.9, stateRef.current.pitch + dy * 0.008));
  };

  const onPointerUp = () => {
    stateRef.current.dragging = false;
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stateRef.current.yaw -= 0.25;
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stateRef.current.yaw += 0.25;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      stateRef.current.pitch = Math.min(0.9, stateRef.current.pitch + 0.15);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      stateRef.current.pitch = Math.max(-0.9, stateRef.current.pitch - 0.15);
    }
  };

  const currentSkillGroup = portfolioData.skills[activePillar];

  return (
    <section ref={stageRef} className="glass-lab-section" aria-labelledby="glass-lab-title">
      <div className="container glass-lab-grid">
        <div className="glass-canvas-shell">
          {webglReady ? (
            <canvas
              ref={canvasRef}
              className="glass-cube-canvas"
              tabIndex={0}
              role="img"
              aria-label="Interactive raymarched frosted glass architecture cube. Drag or use arrow keys to rotate."
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onKeyDown={onKeyDown}
            />
          ) : (
            <div className="glass-cube-fallback">
              <span>2×2×2 Modular Architecture Specimen</span>
            </div>
          )}

          <div className="glass-canvas-controls">
            <div className="glass-preset-row" role="group" aria-label="Optical cube refraction preset">
              {PRESETS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`glass-swatch glass-swatch-${p.id}${presetIdx === idx ? ' is-active' : ''}`}
                  aria-pressed={presetIdx === idx}
                  onClick={() => {
                    setPresetIdx(idx);
                    setActivePillar(idx % portfolioData.skills.length);
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
            {!reducedMotion && (
              <button
                type="button"
                className="glass-pause-btn"
                aria-pressed={paused}
                aria-label={paused ? 'Resume cube rotation' : 'Pause cube rotation'}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>

        <div className="glass-lab-copy">
          <h2 id="glass-lab-title">Eight modular layers. One running whole.</h2>
          <p className="glass-lab-lead">
            Drag or rotate the raymarched glass matrix to inspect the three interconnected disciplines
            powering every shipped system.
          </p>

          <div className="pillar-tabs" role="tablist" aria-label="Engineering pillars">
            {portfolioData.skills.map((group, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <button
                  key={group.category}
                  type="button"
                  role="tab"
                  aria-selected={activePillar === idx}
                  className={`pillar-tab${activePillar === idx ? ' is-active' : ''}`}
                  onClick={() => {
                    setActivePillar(idx);
                    setPresetIdx(idx % PRESETS.length);
                  }}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{group.category}</span>
                </button>
              );
            })}
          </div>

          <ul className="pillar-items">
            {currentSkillGroup.items.map((item) => (
              <li key={item.name} className="pillar-item-row">
                <span>{item.name}</span>
                <span className="pillar-bar" aria-hidden="true">
                  <span style={{ transform: `scaleX(${item.level / 100})` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
