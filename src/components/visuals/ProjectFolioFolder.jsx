import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { projectGroups } from '../../data/projectGroups';

const ASPECT = 0.78;
const SPINE = 0.07;
const HINT_H = 44;
const PRINT_RATIO = 1.06;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

const VOLUMES = [
  {
    id: 'AI systems',
    label: 'AI systems',
    code: 'Vol 01',
    subtitle: 'Enterprise retrieval, compliance & cloud',
    accent: 'intelligence',
    ids: [1, 11, 3],
  },
  {
    id: 'Interactive web',
    label: 'Interactive web',
    code: 'Vol 02',
    subtitle: 'Visual runtimes, motion & commerce',
    accent: 'interface',
    ids: [9, 10, 6],
  },
  {
    id: 'Full stack',
    label: 'Full stack',
    code: 'Vol 03',
    subtitle: 'Portals, RBAC workflows & hosting',
    accent: 'infrastructure',
    ids: [7, 8, 2],
  },
];

const SHORT_NAMES = {
  11: 'Proposal Capture Engine',
  2: 'Ad Compliance System',
  3: 'GPS Management System',
};

const DIAGRAMS = {
  2: {
    mark: 'Roles.\nZero friction.',
    steps: ['Roles', 'Tasks', 'Audit'],
  },
  3: {
    mark: 'Match at\nspeed.',
    steps: ['Docs', 'Extract', 'Rank'],
  },
};

const PAPER = [
  { dx: 0.048, dy: -0.036, w: 0.9, h: 0.955, r: -1.5 },
  { dx: 0.06, dy: 0.005, w: 0.94, h: 0.93, r: 1.0 },
  { dx: 0.052, dy: 0.034, w: 0.87, h: 0.96, r: -0.45 },
];

const STACK = [
  { dx: -0.018, r: -2.1 },
  { dx: 0.022, r: 1.3 },
  { dx: -0.008, r: -0.7 },
];

const SPREAD_R = [-2.6, 1.4, -2.0];

function layoutFor(W, H, n) {
  const compact = W < 740;
  const g = compact ? 16 : W < 1100 ? 36 : 52;
  const vp = compact ? 18 : 24;
  const cy = (H - vp - HINT_H) / 2;
  const areaH = cy * 2 - vp * 2;
  const fh = Math.max(
    140,
    Math.round(
      compact
        ? Math.min(areaH / 1.15, (W - g * 2) / 1.12 / ASPECT)
        : Math.min(areaH / 1.24, H * 0.68, (W / 2 - g) / 1.22 / ASPECT)
    )
  );
  const fw = Math.round(fh * ASPECT);
  const closed = { x: W / 2 - fw / 2, y: cy - fh / 2 };
  const cols = compact ? 2 : Math.max(1, n);
  const rows = Math.ceil(Math.max(1, n) / cols);
  const gap = Math.max(12, Math.round(fw * 0.075));
  const turn = Math.sin(((compact ? 1.5 : 3) * Math.PI) / 180) * (PRINT_RATIO / 2);
  const pw = Math.floor(
    Math.min(
      (W - g * 2 - gap * (cols - 1)) / (cols + turn * 2),
      fw * 0.72,
      compact ? (fh * 1.1 - gap * (rows - 1)) / rows / PRINT_RATIO : fw
    )
  );
  const ph = Math.round(pw * PRINT_RATIO);
  const cards = [];
  for (let i = 0; i < n; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const inRow = Math.min(cols, n - r * cols);
    cards.push({
      x: W / 2 + (c - (inRow - 1) / 2) * (pw + gap),
      y: cy + (r - (rows - 1) / 2) * (ph + gap),
      r: compact ? SPREAD_R[i % 3] * 0.45 : SPREAD_R[i % 3],
    });
  }
  const bcW = fw * (compact ? 0.24 : 0.27);
  const jaw = { x: closed.x + fw - (bcW * 8) / 120, y: closed.y + fh * 0.415 };
  const hintTop = H - vp - HINT_H;
  const rest = compact
    ? { x: W / 2 + fw * 0.3, y: closed.y + fh + (hintTop - closed.y - fh) * 0.5, r: -16 }
    : { x: jaw.x + fw * 0.44 + bcW * 0.9, y: closed.y + fh * 0.96, r: 18 };
  const via = compact
    ? { x: jaw.x + bcW * 0.55, y: jaw.y + (rest.y - jaw.y) * 0.35 }
    : { x: jaw.x + (rest.x - jaw.x) * 0.85, y: jaw.y };

  return { W, H, compact, g, vp, cy, fw, fh, closed, pw, ph, gap, cards, n, bcW, jaw, rest, via };
}

function restState(n, open) {
  const v = open ? 1 : 0;
  return {
    cover: v,
    vc: 0,
    clip: v,
    vk: 0,
    prints: Array.from({ length: n }, () => v),
    vp: Array.from({ length: n }, () => 0),
  };
}

function stepMotion(S, open, ms) {
  const n = S.prints.length;
  let left = Math.min(ms, 100) / 1000;
  while (left > 1e-6) {
    const dt = Math.min(left, 0.008);
    left -= dt;
    const clipTo = open || S.cover > 0.02 ? 1 : 0;
    S.vk += ((clipTo - S.clip) * 165 - S.vk * 23) * dt;
    S.clip += S.vk * dt;

    let home = true;
    for (let i = 0; i < n; i++) if (S.prints[i] > 0.06) home = false;
    const coverTo = open ? (S.clip > 0.35 || S.cover > 0.001 ? 1.07 : -0.07) : home ? -0.07 : 1.07;
    S.vc += ((coverTo - S.cover) * 34 - S.vc * 6.4) * dt;
    S.cover += S.vc * dt;
    if (S.cover > 1) {
      S.cover = 1;
      S.vc = S.vc > 0.3 ? -S.vc * 0.28 : 0;
    } else if (S.cover < 0) {
      S.cover = 0;
      S.vc = S.vc < -0.3 ? -S.vc * 0.22 : 0;
    }

    for (let i = 0; i < n; i++) {
      const p = S.prints[i];
      const to = open
        ? (S.cover > 0.5 && (i === n - 1 || S.prints[i + 1] > 0.16)) || p > 0.02
          ? 1
          : 0
        : i === 0 || S.prints[i - 1] < 0.8 || p < 0.98
          ? 0
          : 1;
      S.vp[i] += ((to - p) * 120 - S.vp[i] * 17) * dt;
      S.prints[i] = p + S.vp[i] * dt;
    }
  }
  const goal = open ? 1 : 0;
  let still =
    Math.abs(S.clip - goal) < 0.002 &&
    Math.abs(S.vk) < 0.02 &&
    S.cover === goal &&
    S.vc === 0;
  for (let i = 0; i < n; i++) {
    if (Math.abs(S.prints[i] - goal) > 0.002 || Math.abs(S.vp[i]) > 0.02) still = false;
  }
  if (still) {
    S.clip = goal;
    S.vk = 0;
    for (let i = 0; i < n; i++) {
      S.prints[i] = goal;
      S.vp[i] = 0;
    }
  }
  return still;
}

function poseFor(L, S, lift) {
  const angle = clamp01(S.cover) * 180;
  const cos = Math.cos((angle * Math.PI) / 180);
  const leftEdge = L.compact ? 0 : Math.min(0, SPINE * L.fw + (1 - SPINE) * L.fw * cos);
  const bx = L.W / 2 - (leftEdge + L.fw) / 2;
  const by = L.closed.y;

  const prints = [];
  for (let i = 0; i < L.n; i++) {
    const p = S.prints[i];
    const st = STACK[i % STACK.length];
    const restX = bx + L.fw * (0.5 + st.dx) - L.pw / 2;
    const restY = by + L.fh * 0.52 - L.ph / 2 - lift * L.fh * 0.095;
    const target = L.cards[i];
    const x = restX + (target.x - L.pw / 2 - restX) * p;
    const y = restY + (target.y - L.ph / 2 - restY) * p;
    const rot = st.r * (1 - p) + target.r * p;
    prints.push({ x, y, rot });
  }

  const k = clamp01(S.clip);
  const u = 1 - k;
  const pullX = bx - L.closed.x + L.jaw.x;
  const pullY = L.jaw.y;
  const cx = u * u * pullX + 2 * u * k * L.via.x + k * k * L.rest.x;
  const cy = u * u * pullY + 2 * u * k * L.via.y + k * k * L.rest.y;

  return {
    bx,
    by,
    angle,
    coverZ: angle < 82 ? 3 : 1,
    prints,
    clip: { dx: cx - L.jaw.x - (bx - L.closed.x), dy: cy - L.jaw.y, rot: L.rest.r * k },
  };
}

export default function ProjectFolioFolder({
  onSelectProject,
  initialCategory,
  surface = 'field',
  autoOpen = true,
}) {
  const uid = useId().replace(/:/g, '');
  const reduced = useReducedMotion();
  const rootRef = useRef(null);
  const shellRef = useRef(null);
  const coverRef = useRef(null);
  const faceRef = useRef(null);
  const spineRef = useRef(null);
  const sheetRefs = useRef([]);
  const bclipRef = useRef(null);
  const gradRef = useRef(null);
  const glossRef = useRef(null);
  const lightRef = useRef(null);

  const defaultVol =
    VOLUMES.find((v) => v.id === initialCategory)?.id || VOLUMES[0].id;
  const [volumeId, setVolumeId] = useState(defaultVol);
  const [open, setOpen] = useState(Boolean(reduced));
  const [size, setSize] = useState({ w: 0, h: 0 });
  const hasAutoOpened = useRef(false);

  const activeCategory = initialCategory && initialCategory !== 'All work' ? initialCategory : volumeId;
  const activeVolume = VOLUMES.find((v) => v.id === activeCategory) || VOLUMES[0];

  const sheets = useMemo(() => {
    return activeVolume.ids
      .map((id) => portfolioData.projects.find((p) => p.id === id))
      .filter(Boolean);
  }, [activeVolume]);

  const m = useRef({
    S: restState(3, Boolean(reduced)),
    L: null,
    open: Boolean(reduced),
    reduced: Boolean(reduced),
    mx: 0,
    my: 0,
    sx: 0,
    sy: 0,
    hover: 0,
    hlift: 0,
    raf: 0,
    last: 0,
  });

  useEffect(() => {
    if (initialCategory && initialCategory !== 'All work') {
      setVolumeId(initialCategory);
    }
  }, [initialCategory]);

  const paint = useCallback(() => {
    const s = m.current;
    const L = s.L;
    if (!L || !shellRef.current) return;
    const P = poseFor(L, s.S, s.hlift);
    const tiltFactor = clamp01(1 - s.S.cover * 1.4);
    const ry = s.sx * 11 * tiltFactor;
    const rx = -s.sy * 8 * tiltFactor;

    shellRef.current.style.transform = `translate3d(${P.bx.toFixed(1)}px, ${P.by.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;

    if (coverRef.current) {
      coverRef.current.style.zIndex = String(P.coverZ);
      coverRef.current.style.transform = `rotateY(${(-P.angle).toFixed(2)}deg)`;
    }
    if (spineRef.current) {
      spineRef.current.style.zIndex = P.angle > 82 ? '1' : '4';
    }
    if (faceRef.current) {
      faceRef.current.style.visibility = P.angle > 90 ? 'hidden' : 'visible';
    }
    P.prints.forEach((p, i) => {
      const el = sheetRefs.current[i];
      if (!el) return;
      el.style.zIndex = s.S.prints[i] > 0.08 ? '5' : '2';
      el.style.transform = `translate3d(${(p.x - P.bx).toFixed(1)}px, ${(p.y - P.by).toFixed(1)}px, 0) rotate(${p.rot.toFixed(2)}deg)`;
    });
    if (bclipRef.current) {
      bclipRef.current.style.transform = `translate3d(${P.clip.dx.toFixed(1)}px, ${P.clip.dy.toFixed(1)}px, 0) rotate(${P.clip.rot.toFixed(2)}deg)`;
    }
    if (rootRef.current) {
      rootRef.current.style.setProperty('--folio-lx', `${(50 + s.sx * 36).toFixed(1)}%`);
      rootRef.current.style.setProperty('--folio-ly', `${(38 + s.sy * 34).toFixed(1)}%`);
    }
    if (gradRef.current) {
      gradRef.current.setAttribute('gradientTransform', `rotate(${(18 + s.sx * 34).toFixed(1)} .5 .5)`);
    }
    if (glossRef.current) {
      glossRef.current.setAttribute('x', (86 + s.sx * 12).toFixed(1));
    }
    if (lightRef.current) {
      lightRef.current.setAttribute('azimuth', (235 + s.sx * 48).toFixed(0));
      lightRef.current.setAttribute('elevation', (44 - s.sy * 14).toFixed(0));
    }
  }, []);

  const kick = useCallback(() => {
    const s = m.current;
    if (s.raf) return;
    s.last = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, Math.max(0, now - s.last));
      s.last = now;
      const still = stepMotion(s.S, s.open, dt);
      s.sx += (s.mx - s.sx) * 0.14;
      s.sy += (s.my - s.sy) * 0.14;
      s.hlift += (s.hover - s.hlift) * 0.16;
      const settledTilt =
        Math.abs(s.mx - s.sx) < 0.002 &&
        Math.abs(s.my - s.sy) < 0.002 &&
        Math.abs(s.hover - s.hlift) < 0.002;
      paint();
      if (!still || !settledTilt) {
        s.raf = requestAnimationFrame(tick);
      } else {
        s.raf = 0;
      }
    };
    s.raf = requestAnimationFrame(tick);
  }, [paint]);

  const L = useMemo(() => {
    if (!size.w || !size.h) return null;
    return layoutFor(size.w, size.h, sheets.length);
  }, [size.w, size.h, sheets.length]);

  useLayoutEffect(() => {
    m.current.L = L;
    paint();
  }, [L, paint]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) setSize({ w: rect.width, h: rect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    m.current.reduced = Boolean(reduced);
    if (reduced) {
      m.current.open = true;
      m.current.S = restState(sheets.length, true);
      setOpen(true);
      paint();
    }
  }, [reduced, sheets.length, paint]);

  useEffect(() => {
    if (!autoOpen || reduced || hasAutoOpened.current) return;
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAutoOpened.current) {
          hasAutoOpened.current = true;
          m.current.open = true;
          m.current.hover = 0;
          setOpen(true);
          kick();
        }
      },
      { threshold: 0.36 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoOpen, reduced, kick]);

  useEffect(() => {
    const rafId = m.current.raf;
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleOpen = (next) => {
    const goal = typeof next === 'boolean' ? next : !m.current.open;
    m.current.open = goal;
    m.current.hover = 0;
    setOpen(goal);
    if (m.current.reduced) {
      m.current.S = restState(sheets.length, goal);
      paint();
    } else {
      kick();
    }
  };

  const switchVolume = (id) => {
    if (id === activeVolume.id) return;
    setVolumeId(id);
    m.current.S = restState(3, true);
    m.current.open = true;
    setOpen(true);
    paint();
  };

  const fw = L ? L.fw : 0;
  const fh = L ? L.fh : 0;
  const pw = L ? L.pw : 0;
  const pcH = fh * 0.17;
  const bcW = L ? L.bcW : 0;

  const vars = {
    '--folio-t': `${(L ? Math.max(12, Math.min(18, fw * 0.033)) : 14).toFixed(2)}px`,
    '--folio-s': `${(L ? Math.max(10, Math.min(12.5, fw * 0.02)) : 11).toFixed(2)}px`,
    '--folio-c': `${(L ? Math.max(11, Math.min(13.5, pw * 0.056)) : 12).toFixed(2)}px`,
    '--folio-m': `${L ? Math.max(8, Math.round(pw * 0.05)) : 10}px`,
    '--folio-lx': '50%',
    '--folio-ly': '38%',
  };

  return (
    <div className={`folio-explorer folio-surface-${surface}`}>
      <div className="folio-toolbar">
        {(!initialCategory || initialCategory === 'All work') && (
          <div className="folio-volumes" role="tablist" aria-label="Project archive volumes">
            {VOLUMES.map((vol) => {
              const selected = vol.id === activeVolume.id;
              return (
                <button
                  key={vol.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`folio-volume-tab tab-${vol.accent}${selected ? ' is-selected' : ''}`}
                  onClick={() => switchVolume(vol.id)}
                >
                  {selected && (
                    <motion.span
                      className="folio-volume-bg"
                      layoutId="folio-active-volume"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 32 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className={`folio-volume-swatch swatch-${vol.accent}`} aria-hidden="true" />
                  <span className="folio-volume-label">{vol.label}</span>
                  <span className="folio-volume-count num">{vol.ids.length}</span>
                </button>
              );
            })}
          </div>
        )}
        <button
          type="button"
          className="folio-toggle-btn"
          aria-expanded={open}
          onClick={() => toggleOpen()}
        >
          <span>{open ? 'Close folder' : 'Open folder'}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={rootRef}
        className={`folio-root${open ? ' is-open' : ''}`}
        data-accent={activeVolume.accent}
        style={vars}
        onPointerMove={(event) => {
          const s = m.current;
          if (event.pointerType !== 'mouse' || s.reduced || !rootRef.current) return;
          const r = rootRef.current.getBoundingClientRect();
          s.mx = Math.max(-1, Math.min(1, ((event.clientX - r.left) / r.width) * 2 - 1));
          s.my = Math.max(-1, Math.min(1, ((event.clientY - r.top) / r.height) * 2 - 1));
          kick();
        }}
        onPointerLeave={() => {
          const s = m.current;
          s.mx = 0;
          s.my = 0;
          s.hover = 0;
          kick();
        }}
      >
        <div className="folio-rig" style={{ visibility: L ? 'visible' : 'hidden' }}>
          <div
            ref={shellRef}
            className="folio-shell"
            style={{ width: fw, height: fh }}
            onClick={() => toggleOpen()}
            onPointerEnter={(event) => {
              if (event.pointerType !== 'mouse' || m.current.reduced || m.current.open) return;
              m.current.hover = 1;
              kick();
            }}
            onPointerLeave={() => {
              if (m.current.reduced) return;
              m.current.hover = 0;
              kick();
            }}
          >
            <div className="folio-back" aria-hidden="true" />
            {L && !L.compact ? (
              <div className={`folio-tab tab-accent-${activeVolume.accent}`} aria-hidden="true" />
            ) : null}

            {PAPER.map((k, i) => (
              <div
                key={i}
                className={`folio-paper${i === PAPER.length - 1 ? ' is-ruled' : ''}`}
                aria-hidden="true"
                style={{
                  left: `${((0.5 + k.dx - k.w / 2) * 100).toFixed(2)}%`,
                  top: `${((0.5 + k.dy - k.h / 2) * 100).toFixed(2)}%`,
                  width: `${(k.w * 100).toFixed(2)}%`,
                  height: `${(k.h * 100).toFixed(2)}%`,
                  transform: `rotate(${k.r}deg)`,
                }}
              />
            ))}

            {sheets.map((project, index) => {
              const title = SHORT_NAMES[project.id] || project.title.split('(')[0].trim();
              const category = projectGroups[project.id] || activeVolume.label;
              const spec = DIAGRAMS[project.id];
              const tone =
                category === 'AI systems' ? 'ai' : category === 'Full stack' ? 'full' : 'web';
              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    sheetRefs.current[index] = el;
                  }}
                  className="folio-sheet"
                  style={{ width: pw, height: L ? L.ph : 0 }}
                  aria-hidden={!open}
                  onClick={(event) => {
                    if (m.current.open) {
                      event.stopPropagation();
                      onSelectProject?.(project);
                    }
                  }}
                >
                  <div className="folio-plate">
                    <div className="folio-plate-media">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${title} website preview`}
                          width="640"
                          height="450"
                          decoding="async"
                          draggable={false}
                        />
                      ) : spec ? (
                        <div className={`folio-plate-spec spec-${tone}`} aria-hidden="true">
                          <strong>{spec.mark}</strong>
                          <div className="folio-spec-steps">
                            {spec.steps.map((step, sIdx) => (
                              <span key={step}>
                                {step}
                                {sIdx < 2 && <ChevronRight size={10} />}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                    <div className="folio-plate-cap">
                      <div className="folio-plate-footer">
                        <div className="folio-plate-meta">
                          <span className="folio-plate-name">{title}</span>
                          <span className="folio-plate-detail">
                            0{index + 1} · {project.tags.slice(0, 2).join(', ')}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="folio-sheet-btn"
                          tabIndex={open ? 0 : -1}
                          onClick={(event) => {
                            event.stopPropagation();
                            if (m.current.open) onSelectProject?.(project);
                          }}
                          aria-label={`Inspect ${title}`}
                        >
                          Inspect
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            <div
              ref={coverRef}
              className="folio-cover"
              style={{ left: `${SPINE * 100}%`, transformOrigin: '0 50%' }}
            >
              <div className="folio-sheen" aria-hidden="true" />
              <div ref={faceRef} className="folio-face">
                <div className="folio-head">
                  <h3 className="folio-title">{activeVolume.code} · {activeVolume.label}</h3>
                  <p>{activeVolume.subtitle}</p>
                  <p>Nanded studio archive</p>
                </div>
                <div className="folio-foot">
                  <p>3 builds inside</p>
                  <svg className="folio-mark" viewBox="0 0 280 78" role="img" aria-label="Work Archive">
                    <defs>
                      <linearGradient id={`${uid}c`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="var(--color-metal-hi)" />
                        <stop offset=".45" stopColor="var(--color-metal-mid)" />
                        <stop offset=".6" stopColor="var(--color-metal-hi)" />
                        <stop offset="1" stopColor="var(--color-metal-lo)" />
                      </linearGradient>
                      <filter
                        id={`${uid}f`}
                        x="-8%"
                        y="-30%"
                        width="116%"
                        height="160%"
                        colorInterpolationFilters="sRGB"
                      >
                        <feTurbulence
                          type="fractalNoise"
                          baseFrequency="0.016 0.03"
                          numOctaves="2"
                          seed="4"
                          result="n"
                        />
                        <feDisplacementMap
                          in="SourceGraphic"
                          in2="n"
                          scale="18"
                          xChannelSelector="R"
                          yChannelSelector="G"
                          result="d"
                        />
                        <feGaussianBlur in="d" stdDeviation="1.2" result="b" />
                        <feColorMatrix
                          in="b"
                          type="matrix"
                          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 16 -6"
                          result="goo"
                        />
                        <feGaussianBlur in="goo" stdDeviation="1.2" result="h" />
                        <feSpecularLighting
                          in="h"
                          surfaceScale="3.5"
                          specularConstant="1.15"
                          specularExponent="18"
                          lightingColor="#ffffff"
                          result="s"
                        >
                          <feDistantLight ref={lightRef} azimuth="235" elevation="44" />
                        </feSpecularLighting>
                        <feComposite in="s" in2="goo" operator="in" result="sp" />
                        <feComposite
                          in="goo"
                          in2="sp"
                          operator="arithmetic"
                          k1="0"
                          k2="0.78"
                          k3="0.7"
                          k4="0"
                        />
                      </filter>
                    </defs>
                    <text
                      x="140"
                      y="56"
                      textAnchor="middle"
                      textLength="220"
                      lengthAdjust="spacingAndGlyphs"
                      fontWeight="700"
                      fontStyle="italic"
                      fontSize="54"
                      fill="none"
                      stroke={`url(#${uid}c)`}
                      strokeWidth="4.4"
                      strokeLinejoin="round"
                      filter={`url(#${uid}f)`}
                    >
                      Index
                    </text>
                  </svg>
                </div>

                <svg
                  className="folio-pclip"
                  viewBox="0 0 24 94"
                  width={pcH * (24 / 94)}
                  height={pcH}
                  style={{ top: -pcH * 0.13 }}
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      ref={gradRef}
                      id={`${uid}p`}
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                      gradientTransform="rotate(18 .5 .5)"
                    >
                      <stop offset="0" stopColor="var(--color-metal-mid)" />
                      <stop offset=".32" stopColor="var(--color-metal-hi)" />
                      <stop offset=".55" stopColor="var(--color-metal-lo)" />
                      <stop offset=".78" stopColor="var(--color-metal-hi)" />
                      <stop offset="1" stopColor="var(--color-metal-lo)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M9 26V72a4.5 4.5 0 0 0 9 0V12a8 8 0 0 0-16 0V80a10 10 0 0 0 20 0V30"
                    fill="none"
                    stroke={`url(#${uid}p)`}
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div
              ref={spineRef}
              className="folio-spine"
              style={{ width: `${SPINE * 100}%` }}
              aria-hidden="true"
            />

            <svg
              ref={bclipRef}
              className="folio-bclip"
              viewBox="0 0 120 64"
              width={bcW}
              height={bcW * (64 / 120)}
              style={{
                marginLeft: fw - bcW * (104 / 120),
                marginTop: fh * 0.415 - bcW * (32 / 120),
                transformOrigin: '80% 50%',
              }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={`${uid}w`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--color-metal-hi)" />
                  <stop offset=".5" stopColor="var(--color-metal-mid)" />
                  <stop offset="1" stopColor="var(--color-metal-hi)" />
                </linearGradient>
                <linearGradient id={`${uid}b`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="var(--color-clip-seam)" />
                  <stop offset=".45" stopColor="var(--color-clip-body)" />
                  <stop offset="1" stopColor="var(--color-clip-seam)" />
                </linearGradient>
                <linearGradient id={`${uid}g`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="var(--color-metal-hi)" stopOpacity="0" />
                  <stop offset=".5" stopColor="var(--color-metal-hi)" stopOpacity=".55" />
                  <stop offset="1" stopColor="var(--color-metal-hi)" stopOpacity="0" />
                </linearGradient>
                <clipPath id={`${uid}k`}>
                  <path d="M76 5h30a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H76z" />
                </clipPath>
              </defs>
              <path
                d="M80 15C60 19 46 27 31 23.5a9 9 0 1 0 0 17C46 37 60 45 80 49"
                fill="none"
                stroke={`url(#${uid}w)`}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path d="M76 5h30a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H76z" fill={`url(#${uid}b)`} />
              <g clipPath={`url(#${uid}k)`}>
                <rect ref={glossRef} x="86" y="5" width="9" height="54" fill={`url(#${uid}g)`} />
              </g>
              <path d="M76 5v54" stroke="var(--color-clip-seam)" strokeWidth="1.4" />
            </svg>
          </div>
        </div>

        <button
          type="button"
          className="folio-hint"
          style={{ bottom: L ? L.vp : 18, height: HINT_H }}
          aria-expanded={open}
          onClick={() => toggleOpen()}
        >
          {open ? 'Close file' : 'Open file'}
        </button>
      </div>
    </div>
  );
}
