import { ExtrudeGeometry, Shape, ShapeGeometry } from 'three';

export const panelSize = { width: 6, height: 3.48, depth: 0.11, inset: 0.13 };

function roundedRectangle(width, height, radius) {
  const shape = new Shape();
  const left = -width / 2;
  const right = width / 2;
  const bottom = -height / 2;
  const top = height / 2;
  shape.moveTo(left + radius, bottom);
  shape.lineTo(right - radius, bottom);
  shape.quadraticCurveTo(right, bottom, right, bottom + radius);
  shape.lineTo(right, top - radius);
  shape.quadraticCurveTo(right, top, right - radius, top);
  shape.lineTo(left + radius, top);
  shape.quadraticCurveTo(left, top, left, top - radius);
  shape.lineTo(left, bottom + radius);
  shape.quadraticCurveTo(left, bottom, left + radius, bottom);
  return shape;
}

export function createPanelGeometry() {
  const { width, height, depth } = panelSize;
  const geometry = new ExtrudeGeometry(roundedRectangle(width, height, 0.19), {
    depth,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.026,
    bevelSize: 0.026,
    bevelSegments: 5,
    curveSegments: 16,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

export function createScreenGeometry(imageWidth, imageHeight) {
  const width = panelSize.width - panelSize.inset * 2;
  const height = panelSize.height - panelSize.inset * 2;
  const geometry = new ShapeGeometry(roundedRectangle(width, height, 0.095), 16);
  const position = geometry.getAttribute('position');
  const uv = geometry.getAttribute('uv');
  const imageAspect = imageWidth / imageHeight;
  const screenAspect = width / height;
  const cropX = Math.min(1, screenAspect / imageAspect);
  const cropY = Math.min(1, imageAspect / screenAspect);
  for (let index = 0; index < position.count; index += 1) {
    const x = position.getX(index) / width + 0.5;
    const y = position.getY(index) / height + 0.5;
    // Cover the inset without stretching the capture. Keep its page header visible.
    uv.setXY(index, (1 - cropX) / 2 + x * cropX, 1 - (1 - y) * cropY);
  }
  uv.needsUpdate = true;
  return geometry;
}
