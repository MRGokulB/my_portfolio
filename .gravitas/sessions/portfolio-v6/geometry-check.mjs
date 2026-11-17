import assert from 'node:assert/strict';
import { Mesh, MeshBasicMaterial, DoubleSide, Raycaster, Vector3 } from 'three';
import {
  makePortalGeometry,
  makeRibbonGeometry,
  traceCurve,
} from '../../../src/components/signal/pathGeometry.js';
const portal = makePortalGeometry(),
  ribbon = makeRibbonGeometry();
for (const geometry of [portal, ribbon]) {
  assert.ok(
    Array.from(geometry.attributes.position.array).every(Number.isFinite),
  );
  assert.ok(
    Array.from(geometry.attributes.normal.array).every(Number.isFinite),
  );
  assert.ok(geometry.attributes.position.count > 100);
}
assert.equal(portal.parameters.options.bevelEnabled, true);
assert.ok(portal.parameters.options.bevelSegments >= 8);
const mesh = new Mesh(portal, new MeshBasicMaterial({ side: DoubleSide }));
mesh.updateMatrixWorld();
const ray = new Raycaster(new Vector3(0, 0, 5), new Vector3(0, 0, -1));
assert.equal(
  ray.intersectObject(mesh).length,
  0,
  'Portal center must remain a real open hole',
);
ray.set(new Vector3(0.65, 0, 5), new Vector3(0, 0, -1));
assert.ok(
  ray.intersectObject(mesh).length > 0,
  'Outer frame must remain solid',
);
assert.ok(ribbon.boundingBox.max.x - ribbon.boundingBox.min.x > 7);
for (const x of [-2.4, -0.8, 0.8, 2.4]) {
  let closest;
  for (let i = 0; i <= 2000; i++) {
    const point = traceCurve.getPointAt(i / 2000);
    if (!closest || Math.abs(point.x - x) < Math.abs(closest.x - x))
      closest = point;
  }
  assert.ok(Math.abs(closest.x - x) < 0.01);
  assert.ok(
    Math.abs(closest.z) + 0.28 < 0.48,
    'Ribbon must pass inside aperture width',
  );
  assert.ok(
    Math.abs(closest.y - 0.22) + 0.025 < 0.85,
    'Selected aperture must still contain the ribbon',
  );
}
portal.dispose();
ribbon.dispose();
mesh.material.dispose();
console.log(
  'PASS finite geometry, smooth bevels, real portal holes, solid frames and continuous ribbon clearance.',
);
console.log('VERDICT: PASS');
