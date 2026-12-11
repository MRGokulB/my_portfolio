// Run with: node --test src/components/loupe/loupeMath.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lensRadius, nearestPoint, toUv } from './loupeMath.js';

const rect = { left: 100, top: 50, width: 800, height: 500 };
const points = [
  { id: 'a', x: 0.2, y: 0.2 },
  { id: 'b', x: 0.8, y: 0.2 },
  { id: 'c', x: 0.5, y: 0.9 },
];

test('toUv maps and clamps pointer positions', () => {
  assert.deepEqual(toUv(500, 300, rect), { x: 0.5, y: 0.5 });
  assert.deepEqual(toUv(0, 0, rect), { x: 0, y: 0 });
  assert.deepEqual(toUv(2000, 2000, rect), { x: 1, y: 1 });
});

test('nearestPoint picks the closest point and honours the limit', () => {
  assert.equal(nearestPoint(points, { x: 0.25, y: 0.25 }, 1.6).id, 'a');
  assert.equal(nearestPoint(points, { x: 0.52, y: 0.8 }, 1.6).id, 'c');
  assert.equal(nearestPoint(points, { x: 0.5, y: 0.4 }, 1.6, 0.05), null);
});

test('nearestPoint weighs vertical distance by aspect', () => {
  // 0.3 down on a 1.6:1 frame is 0.1875 widths, nearer than 0.25 across.
  const pts = [
    { id: 'across', x: 0.75, y: 0.5 },
    { id: 'down', x: 0.5, y: 0.8 },
  ];
  assert.equal(nearestPoint(pts, { x: 0.5, y: 0.5 }, 1.6).id, 'down');
});

test('lensRadius stays inside its clamp', () => {
  assert.equal(lensRadius(300), 46);
  assert.equal(lensRadius(800), 88);
  assert.equal(lensRadius(2000), 104);
});
