import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const ASPECT = 0.78;
const SPINE = 0.07;
const HINT_H = 44;
const PRINT_RATIO = 1.04;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

const PAPER = [
  { dx: 0.05, dy: -0.04, w: 0.9, h: 0.955, r: -1.6 },
  { dx: 0.062, dy: 0.004, w: 0.94, h: 0.93, r: 1.1 },
  { dx: 0.055, dy: 0.036, w: 0.86, h: 0.96, r: -0.5 },
];

const STACK = [
  { dx: -0.02, r: -2.2 },
  { dx: 0.025, r: 1.4 },
  { dx: -0.01, r: -0.8 },
  { dx: 0.015, r: 0.6 },
];

const SPREAD_R = [-3, 1.6, -1.4, 2.8];

function layoutFor(W, H, n) {
  const compact = W < 760;
  const g = compact ? 16 : W < 1100 ? 40 : 56;
  const vp = compact ? 20 : 28;
  const cy = (H - vp - HINT_H) / 2;
  const areaH = cy * 2 - vp * 2;
  const fh = Math.max(
    140,
    Math.round(
      compact
        ? Math.min(areaH / 1.16, (W - g * 2) / 1.1 / ASPECT)
        : Math.min(areaH / 1.26, H * 0.68, (W / 2 - g) / 1.23 / ASPECT)
    )
  );
  const fw = Math.round(fh * ASPECT);
  const closed = { x: W / 2 - fw / 2, y: cy - fh / 2 };
  const cols = compact ? 2 : Math.max(1, n);
  const rows = Math.ceil(Math.max(1, n) / cols);
  const gap = Math.max(12, Math.round(fw * 0.06));
  const turn = Math.sin(((compact ? 1.5 : 3) * Math.PI) / 180) * (PRINT_RATIO / 2);
  const pw = Math.floor(
    Math.min(
      (W - g * 2 - gap * (cols - 1)) / (cols + turn * 2),
      fw * 0.68,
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
      r: compact ? SPREAD_R[i % 4] * 0.5 : SPREAD_R[i % 4],
    });
  }
  const bcW = fw * (compact ? 0.24 : 0.27);
  const jaw = { x: closed.x + fw - (bcW * 8) / 120, y: closed.y + fh * 0.415 };
  const hintTop = H - vp - HINT_H;
  const rest = compact
    ? { x: W / 2 + fw * 0.3, y: closed.y + fh + (hintTop - closed.y - fh) * 0.52, r: -16 }
    : { x: jaw.x + fw * 0.43 + bcW * 0.92, y: closed.y + fh * 0.97, r: 18 };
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
    S.vk += ((clipTo - S.clip) * 110 - S.vk * 19) * dt;
    S.clip += S.vk * dt;

    let home = true;
    for (let i = 0; i < n; i++) if (S.prints[i] > 0.06) home = false;
    const coverTo = open ? (S.clip > 0.4 || S.cover > 0.001 ? 1.07 : -0.07) : home ? -0.07 : 1.07;
    S.vc += ((coverTo - S.cover) * 22 - S.vc * 5.4) * dt;
    S.cover += S.vc * dt;
    if (S.cover > 1) {
      S.cover = 1;
      S.vc = S.vc > 0.3 ? -S.vc * 0.3 : 0;
    } else if (S.cover < 0) {
      S.cover = 0;
      S.vc = S.vc < -0.3 ? -S.vc * 0.24 : 0;
    }

    for (let i = 0; i < n; i++) {
      const p = S.prints[i];
      const to = open
        ? (S.cover > 0.56 && (i === n - 1 || S.prints[i + 1] > 0.2)) || p > 0.02
          ? 1
          : 0
        : i === 0 || S.prints[i - 1] < 0.8 || p < 0.98
          ? 0
          : 1;
      S.vp[i] += ((to - p) * 90 - S.vp[i] * 15.5) * dt;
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
    const k = STACK[i % 4];
    const p = S.prints[i];
    const pc = clamp01(p);
    const hx = bx + L.fw * (0.535 + k.dx);
    const hy =
      by +
      L.fh * (0.04 + i * 0.012) +
      L.ph / 2 -
      lift * (1 - clamp01(S.cover * 6)) * (0.06 + 0.012 * i) * L.fh;
    const c = L.cards[i];
    const swing = Math.max(-5, Math.min(5, S.vp[i] * 1.5)) * (c.x < hx ? 1 : -1);
    prints.push({
      x: hx + (c.x - hx) * p,
      y: hy + (c.y - hy) * p,
      r: k.r + (c.r - k.r) * p + swing * Math.sin(pc * Math.PI),
      p,
    });
  }
  const u = Math.max(0, Math.min(1.02, S.clip));
  const jx = (1 - u) * (1 - u) * L.jaw.x + 2 * (1 - u) * u * L.via.x + u * u * L.rest.x;
  const jy = (1 - u) * (1 - u) * L.jaw.y + 2 * (1 - u) * u * L.via.y + u * u * L.rest.y;
  return {
    bx,
    by,
    angle,
    front: angle < 90,
    flash: Math.sin((angle * Math.PI) / 180) * 0.2,
    clip: { x: jx, y: jy, r: L.rest.r * u },
    prints,
  };
}

const DOSSIER_IDS = [1, 9, 10, 11];
const DOSSIER_DETAILS = {
  1: { code: 'Spec 01', detail: 'Cloud Run, Brotli Nginx, SEO/AEO' },
  9: { code: 'Spec 02', detail: 'V8 Call Stack & Heap Visualizer' },
  10: { code: 'Spec 03', detail: 'Contiguous Memory & Pointers' },
  11: { code: 'Spec 04', detail: 'pgvector RAG & WeasyPrint PDF' },
};

export default function FrostedFolio({ onSelectProject }) {
  const sheets = useMemo(
    () =>
      DOSSIER_IDS.map((id) => {
        const proj = portfolioData.projects.find((p) => p.id === id);
        if (!proj) return null;
        return {
          ...proj,
          code: DOSSIER_DETAILS[id]?.code || 'Spec',
          detail: DOSSIER_DETAILS[id]?.detail || proj.tags.slice(0, 2).join(', '),
        };
      }).filter(Boolean),
    []
  );

  const n = sheets.length;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [open, setOpen] = useState(false);
  const [L, setL] = useState(null);

  const rootRef = useRef(null);
  const shellRef = useRef(null);
  const coverRef = useRef(null);
  const faceRef = useRef(null);
  const bclipRef = useRef(null);
  const sheetRefs = useRef([]);
  const gradRef = useRef(null);
  const lightRef = useRef(null);
  const glossRef = useRef(null);

  const m = useRef({
    L: null,
    S: restState(n, false),
    open: false,
    raf: 0,
    last: 0,
    reduced: false,
    mx: 0,
    my: 0,
    tx: 0,
    ty: 0,
    vx: 0,
    vy: 0,
    hover: 0,
    lift: 0,
    vl: 0,
  });

  const paint = useCallback(() => {
    const s = m.current;
    const lay = s.L;
    const shell = shellRef.current;
    const cover = coverRef.current;
    if (!lay || !shell || !cover) return;

    const P = poseFor(lay, s.S, s.lift);
    const amp = 10 - 7.5 * (P.angle / 180);
    shell.style.transformOrigin = `${(lay.W / 2 - P.bx).toFixed(1)}px ${(lay.cy - P.by).toFixed(1)}px`;
    shell.style.transform = `translate3d(${P.bx.toFixed(2)}px,${P.by.toFixed(2)}px,0) rotateX(${(-s.ty * amp).toFixed(3)}deg) rotateY(${(s.tx * amp).toFixed(3)}deg)`;
    shell.style.setProperty('--ffl-lx', `${(50 + s.tx * 40).toFixed(1)}%`);
    shell.style.setProperty('--ffl-ly', `${(38 + s.ty * 34).toFixed(1)}%`);
    shell.style.setProperty('--ffl-fl', P.flash.toFixed(3));
    cover.style.transform = `rotateY(${(-P.angle).toFixed(2)}deg)`;
    if (faceRef.current) faceRef.current.style.opacity = P.front ? '1' : '0';

    for (let i = 0; i < P.prints.length; i++) {
      const el = sheetRefs.current[i];
      if (!el) continue;
      const q = P.prints[i];
      const deep = (1 - Math.max(0, Math.min(1, q.p))) * lay.fw * 0.007 * (1 + i * 0.2);
      el.style.transform = `translate3d(${(q.x - lay.pw / 2 - P.bx - s.tx * deep).toFixed(2)}px,${(q.y - lay.ph / 2 - P.by - s.ty * deep).toFixed(2)}px,0) rotate(${q.r.toFixed(3)}deg)`;
      el.style.zIndex = P.front ? '2' : '6';
    }

    const bc = bclipRef.current;
    if (bc) {
      bc.style.transform = `translate3d(${(P.clip.x - lay.jaw.x - (P.bx - lay.closed.x)).toFixed(2)}px,${(P.clip.y - lay.jaw.y).toFixed(2)}px,0) rotate(${P.clip.r.toFixed(2)}deg)`;
    }
    if (gradRef.current) {
      gradRef.current.setAttribute(
        'gradientTransform',
        `rotate(${(18 + s.tx * 50 + s.ty * 24).toFixed(1)} .5 .5)`
      );
    }
    if (lightRef.current) {
      lightRef.current.setAttribute('azimuth', (235 + s.tx * 70).toFixed(1));
    }
    if (glossRef.current) {
      glossRef.current.setAttribute('x', (86 + s.tx * 9).toFixed(1));
    }
  }, []);

  const kick = useCallback(() => {
    const s = m.current;
    if (s.raf) return;
    s.last = 0;
    const tick = () => {
      const now = performance.now();
      const dt = s.last ? Math.min(100, now - s.last) : 16;
      s.last = now;
      let still = true;
      if (s.reduced) {
        s.S = restState(s.S.prints.length, s.open);
        s.tx = 0;
        s.ty = 0;
        s.vx = 0;
        s.vy = 0;
        s.lift = 0;
        s.vl = 0;
      } else {
        still = stepMotion(s.S, s.open, dt);
        let left = dt / 1000;
        while (left > 1e-6) {
          const h = Math.min(left, 0.008);
          left -= h;
          s.vx += ((s.mx - s.tx) * 70 - s.vx * 11.5) * h;
          s.tx += s.vx * h;
          s.vy += ((s.my - s.ty) * 70 - s.vy * 11.5) * h;
          s.ty += s.vy * h;
          s.vl += ((s.hover - s.lift) * 150 - s.vl * 14) * h;
          s.lift += s.vl * h;
        }
        if (
          Math.abs(s.mx - s.tx) > 0.002 ||
          Math.abs(s.my - s.ty) > 0.002 ||
          Math.abs(s.vx) > 0.01 ||
          Math.abs(s.vy) > 0.01
        ) {
          still = false;
        }
        if (Math.abs(s.hover - s.lift) > 0.003 || Math.abs(s.vl) > 0.01) still = false;
      }
      paint();
      s.raf = still ? 0 : requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  }, [paint]);

  useEffect(() => {
    const el = rootRef.current;
    const motionState = m.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionState.reduced = mq.matches;
    const onMq = () => {
      motionState.reduced = mq.matches;
      kick();
    };
    mq.addEventListener('change', onMq);

    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      if (r.width < 10 || r.height < 10) return;
      const lay = layoutFor(r.width, r.height, n);
      motionState.L = lay;
      if (motionState.S.prints.length !== n) motionState.S = restState(n, motionState.open);
      setL(lay);
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      mq.removeEventListener('change', onMq);
      cancelAnimationFrame(motionState.raf);
      motionState.raf = 0;
    };
  }, [n, kick]);

  useLayoutEffect(() => {
    paint();
  }, [L, paint]);

  const toggle = useCallback(
    (next) => {
      const s = m.current;
      const to = next === undefined ? !s.open : next;
      if (to === s.open) return;
      s.open = to;
      if (to) s.hover = 0;
      setOpen(to);
      kick();
    },
    [kick]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') toggle(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, toggle]);

  const onPointerMove = (e) => {
    const s = m.current;
    if (e.pointerType !== 'mouse' || s.reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    s.mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    s.my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    kick();
  };

  const onPointerLeave = () => {
    const s = m.current;
    s.mx = 0;
    s.my = 0;
    s.hover = 0;
    kick();
  };

  const onHover = (v) => (e) => {
    const s = m.current;
    if (e.pointerType !== 'mouse' || s.reduced) return;
    s.hover = s.open ? 0 : v;
    kick();
  };

  const fw = L ? L.fw : 0;
  const fh = L ? L.fh : 0;
  const pw = L ? L.pw : 0;
  const pcH = fh * 0.17;
  const bcW = L ? L.bcW : 0;

  const vars = {
    '--ffl-t': `${(L ? Math.max(12, Math.min(20, fw * 0.033)) : 14).toFixed(2)}px`,
    '--ffl-s': `${(L ? Math.max(11, Math.min(13, fw * 0.02)) : 11).toFixed(2)}px`,
    '--ffl-c': `${(L ? Math.max(11, Math.min(13.5, pw * 0.058)) : 12).toFixed(2)}px`,
    '--ffl-m': `${L ? Math.max(6, Math.round(pw * 0.048)) : 8}px`,
    '--ffl-lx': '50%',
    '--ffl-ly': '38%',
    '--ffl-fl': '0',
  };

  return (
    <section className="dossier-section" aria-labelledby="dossier-title">
      <div className="container dossier-intro">
        <div>
          <h2 id="dossier-title">Inside the technical dossier.</h2>
          <p>
            Open the translucent folio to inspect four flagship architectures up close, or click any
            fanned plate for its full specification.
          </p>
        </div>
        <button
          type="button"
          className="dossier-toggle-btn"
          aria-expanded={open}
          onClick={() => toggle()}
        >
          <span>{open ? 'Close dossier' : 'Open dossier'}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={rootRef}
        className={`ffl-root${open ? ' ffl-open' : ''}`}
        style={vars}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <div className="ffl-glow" aria-hidden="true" />
        <div className="ffl-rig" style={{ visibility: L ? 'visible' : 'hidden' }}>
          <div
            ref={shellRef}
            className="ffl-shell"
            style={{ width: fw, height: fh }}
            onClick={() => toggle()}
            onPointerEnter={onHover(1)}
            onPointerLeave={onHover(0)}
          >
            <div className="ffl-back" aria-hidden="true" />
            {L && !L.compact ? <div className="ffl-tab" aria-hidden="true" /> : null}
            {PAPER.map((k, i) => (
              <div
                key={i}
                className={`ffl-paper${i === PAPER.length - 1 ? ' ffl-ruled' : ''}`}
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

            {sheets.map((sh, i) => (
              <article
                key={sh.id}
                ref={(el) => {
                  sheetRefs.current[i] = el;
                }}
                className="ffl-sheet"
                style={{ width: pw, height: L ? L.ph : 0 }}
                aria-label={`${sh.code}: ${sh.title}`}
                aria-hidden={!open}
                onClick={(e) => {
                  if (m.current.open) {
                    e.stopPropagation();
                    onSelectProject?.(sh);
                  }
                }}
              >
                <div className="ffl-in">
                  <div className="ffl-photo">
                    {sh.image && (
                      <img
                        src={sh.image}
                        alt={sh.title}
                        width={640}
                        height={440}
                        decoding="async"
                        draggable={false}
                      />
                    )}
                  </div>
                  <div className="ffl-cap">
                    <span className="ffl-name">{sh.title}</span>
                    <span className="ffl-code">{sh.code}</span>
                    <span className="ffl-det">{sh.detail}</span>
                    <button
                      type="button"
                      className="ffl-sheet-btn"
                      tabIndex={open ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (m.current.open) onSelectProject?.(sh);
                      }}
                      aria-label={`Open ${sh.title} case study`}
                    >
                      Inspect build
                    </button>
                  </div>
                </div>
              </article>
            ))}

            <div
              ref={coverRef}
              className="ffl-cover"
              style={{ left: `${SPINE * 100}%`, transformOrigin: '0 50%' }}
            >
              <div className="ffl-sheen" aria-hidden="true" />
              <div ref={faceRef} className="ffl-face">
                <div className="ffl-head">
                  <h3 className="ffl-title">File 01</h3>
                  <p>Shipped systems archive</p>
                  <p>Nanded studio, 2026</p>
                </div>
                <div className="ffl-foot">
                  <p>Four builds inside</p>
                  <svg className="ffl-mark" viewBox="0 0 300 84" role="img" aria-label="Gokul Folio">
                    <defs>
                      <linearGradient id={`${uid}c`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="var(--color-ink-light)" />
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
                          scale="22"
                          xChannelSelector="R"
                          yChannelSelector="G"
                          result="d"
                        />
                        <feGaussianBlur in="d" stdDeviation="1.4" result="b" />
                        <feColorMatrix
                          in="b"
                          type="matrix"
                          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 16 -6"
                          result="goo"
                        />
                        <feGaussianBlur in="goo" stdDeviation="1.4" result="h" />
                        <feSpecularLighting
                          in="h"
                          surfaceScale="4"
                          specularConstant="1.2"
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
                      x="150"
                      y="60"
                      textAnchor="middle"
                      textLength="250"
                      lengthAdjust="spacingAndGlyphs"
                      fontWeight="700"
                      fontStyle="italic"
                      fontSize="58"
                      fill="none"
                      stroke={`url(#${uid}c)`}
                      strokeWidth="4.6"
                      strokeLinejoin="round"
                      filter={`url(#${uid}f)`}
                    >
                      Folio
                    </text>
                  </svg>
                </div>

                <svg
                  className="ffl-pclip"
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

            <div className="ffl-spine" style={{ width: `${SPINE * 100}%` }} aria-hidden="true" />

            <svg
              ref={bclipRef}
              className="ffl-bclip"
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
              <path
                d="M76 5h30a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H76z"
                fill={`url(#${uid}b)`}
              />
              <g clipPath={`url(#${uid}k)`}>
                <rect ref={glossRef} x="86" y="5" width="9" height="54" fill={`url(#${uid}g)`} />
              </g>
              <path d="M76 5v54" stroke="var(--color-clip-seam)" strokeWidth="1.4" />
            </svg>
          </div>
        </div>

        <button
          type="button"
          className="ffl-hint"
          style={{ bottom: L ? L.vp : 18, height: HINT_H }}
          aria-expanded={open}
          onClick={() => toggle()}
        >
          {open ? 'Close file' : 'Open file'}
        </button>
      </div>
    </section>
  );
}
