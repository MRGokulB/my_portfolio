export const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Pointer position as fractions of the frame (0–1 on each axis).
export function toUv(clientX, clientY, rect) {
  return {
    x: clamp01((clientX - rect.left) / rect.width),
    y: clamp01((clientY - rect.top) / rect.height),
  };
}

// Closest inspection point, measured in frame-width units so wide frames are
// not biased vertically. `within` limits how far the pointer may be.
export function nearestPoint(points, uv, aspect, within = Infinity) {
  let best = null;
  let bestDistance = within;
  for (const point of points) {
    const d = Math.hypot(point.x - uv.x, (point.y - uv.y) / aspect);
    if (d < bestDistance) {
      bestDistance = d;
      best = point;
    }
  }
  return best;
}

// Lens radius in px: 11% of the frame width, kept between 46 and 104px.
// The CSS twin is `clamp(46px, 11cqi, 104px)` on .specimen-stage.
export const lensRadius = (frameWidth) => Math.min(104, Math.max(46, frameWidth * 0.11));
