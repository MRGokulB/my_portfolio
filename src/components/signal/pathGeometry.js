import {
  Shape,
  Path,
  ExtrudeGeometry,
  CatmullRomCurve3,
  Vector3,
  BufferGeometry,
  Float32BufferAttribute,
} from 'three';

function roundedPath(target, x, y, width, height, radius) {
  target.moveTo(x + radius, y);
  target.lineTo(x + width - radius, y);
  target.quadraticCurveTo(x + width, y, x + width, y + radius);
  target.lineTo(x + width, y + height - radius);
  target.quadraticCurveTo(
    x + width,
    y + height,
    x + width - radius,
    y + height,
  );
  target.lineTo(x + radius, y + height);
  target.quadraticCurveTo(x, y + height, x, y + height - radius);
  target.lineTo(x, y + radius);
  target.quadraticCurveTo(x, y, x + radius, y);
  return target;
}
export function makePortalGeometry() {
  const shape = roundedPath(new Shape(), -0.72, -1.1, 1.44, 2.2, 0.48);
  shape.holes.push(roundedPath(new Path(), -0.48, -0.85, 0.96, 1.7, 0.28));
  const geometry = new ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.065,
    bevelSegments: 10,
    curveSegments: 28,
    steps: 1,
  });
  geometry.translate(0, 0, -0.11);
  geometry.computeBoundingBox();
  return geometry;
}
export const traceCurve = new CatmullRomCurve3([
  new Vector3(-3.7, -0.2, 0.34),
  new Vector3(-2.4, 0.02, 0),
  new Vector3(-1.45, 0.22, -0.2),
  new Vector3(-0.8, 0.08, 0),
  new Vector3(0.1, -0.18, 0.24),
  new Vector3(0.8, 0.02, 0),
  new Vector3(1.6, 0.22, -0.17),
  new Vector3(2.4, 0.06, 0),
  new Vector3(3.7, 0.45, 0.05),
]);
export function makeRibbonGeometry(segments = 220) {
  const positions = [],
    indices = [];
  for (let index = 0; index <= segments; index++) {
    const t = index / segments;
    const point = traceCurve.getPointAt(t),
      tangent = traceCurve.getTangentAt(t);
    const side = new Vector3()
      .crossVectors(tangent, new Vector3(0, 1, 0))
      .normalize();
    const up = new Vector3().crossVectors(side, tangent).normalize();
    const twist = Math.sin(t * Math.PI * 3) * 0.24;
    side.applyAxisAngle(tangent, twist);
    up.applyAxisAngle(tangent, twist);
    for (const [width, depth] of [
      [-0.28, -0.025],
      [0.28, -0.025],
      [0.28, 0.025],
      [-0.28, 0.025],
    ]) {
      const corner = point
        .clone()
        .addScaledVector(side, width)
        .addScaledVector(up, depth);
      positions.push(corner.x, corner.y, corner.z);
    }
    if (index < segments)
      for (let edge = 0; edge < 4; edge++) {
        const a = index * 4 + edge,
          b = index * 4 + ((edge + 1) % 4),
          c = a + 4,
          d = b + 4;
        indices.push(a, c, b, b, c, d);
      }
  }
  indices.push(0, 1, 2, 0, 2, 3);
  const end = segments * 4;
  indices.push(end, end + 2, end + 1, end, end + 3, end + 2);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  return geometry;
}
