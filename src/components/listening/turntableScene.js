import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { releases } from './records';

function texture(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function vinylSurface() {
  return texture(1024, 1024, (ctx, w) => {
    const r = w / 2;
    ctx.fillStyle = '#151521';
    ctx.fillRect(0, 0, w, w);
    const gloss = ctx.createConicGradient(-0.28, r, r);
    for (const [at, tone] of [
      [0, '#14131c'],
      [0.12, '#30313e'],
      [0.2, '#666774'],
      [0.25, '#35333c'],
      [0.34, '#11121a'],
      [0.55, '#1c1b26'],
      [0.69, '#666371'],
      [0.75, '#2d2d39'],
      [0.88, '#11121c'],
      [1, '#14131c'],
    ])
      gloss.addColorStop(at, tone);
    ctx.fillStyle = gloss;
    ctx.fillRect(0, 0, w, w);
    for (let radius = 116; radius < r; radius += 2.2) {
      ctx.beginPath();
      ctx.arc(r, r, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(9,9,16,' + (0.18 + 0.14 * Math.sin(radius * 0.32)) + ')';
      ctx.lineWidth = radius % 84 < 4 ? 2.1 : 0.86;
      ctx.stroke();
    }
  });
}

function labelSurface(release) {
  return texture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = release.color;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = release.ink;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h * 0.38);
    ctx.clip();
    for (let n = -4; n < 12; n++) {
      ctx.beginPath();
      ctx.ellipse(82 + n * 28, 54, 88, 164, -0.53, 0, 2 * Math.PI);
      ctx.lineWidth = 5;
      ctx.strokeStyle = release.ink;
      ctx.stroke();
    }
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.font = 'bold 29px monospace';
    ctx.fillText('GB  /  A' + release.number, 256, 226);
    ctx.font = 'bold 38px Arial';
    ctx.fillText(release.record.title, 256, 338, 408);
    ctx.font = '23px monospace';
    ctx.fillText('33⅓  ·  STEREO', 256, 382);
  });
}

export function mountTurntable(host, onAction, onLoss) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!context) throw new Error('WebGL 2 is unavailable');
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-3.6, 3.6, 2.8, -2.8, 0.1, 48);
  camera.position.set(2.4, 10.8, 6.2);
  camera.lookAt(0, 0.12, 0);
  const environment = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const lighting = pmrem.fromScene(environment, 0.04);
  environment.dispose();
  pmrem.dispose();
  scene.environment = lighting.texture;
  scene.environmentIntensity = 0.86;
  scene.add(new THREE.HemisphereLight(0xfff6e1, 0x8f7389, 1.35));
  const key = new THREE.DirectionalLight(0xfff7e4, 2.35);
  key.position.set(-4, 8, 3);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 20 });
  key.shadow.normalBias = 0.015;
  scene.add(key);
  const deck = new THREE.Group();
  scene.add(deck);
  const materials = [],
    maps = [],
    geometries = [],
    controls = [];
  function finish(color, metalness = 0, roughness = 0.45, extras = {}) {
    const mat = new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extras });
    materials.push(mat);
    return mat;
  }
  function part(geometry, material, x, y, z, parent = deck) {
    geometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function box(w, h, d, bevel, mat, x, y, z, parent) {
    return part(new RoundedBoxGeometry(w, h, d, 3, bevel), mat, x, y, z, parent);
  }
  function cylinder(r, h, mat, x, y, z, parent, segments = 72) {
    return part(new THREE.CylinderGeometry(r, r, h, segments), mat, x, y, z, parent);
  }
  function face(radius, mat, x, y, z) {
    const mesh = part(new THREE.CircleGeometry(radius, 160), mat, x, y, z);
    mesh.rotation.x = -Math.PI / 2;
    mesh.castShadow = false;
    return mesh;
  }
  function lettering(text, x, z, width, color, height = 0.12, y = 0.428) {
    const map = texture(768, 96, (ctx) => {
      ctx.fillStyle = color;
      ctx.font = 'bold 56px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(text, 384, 68, 738);
    });
    maps.push(map);
    const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false });
    materials.push(mat);
    const mesh = part(new THREE.PlaneGeometry(width, height), mat, x, y, z);
    mesh.rotation.x = -Math.PI / 2;
    mesh.castShadow = false;
  }
  function control(mesh, action) {
    mesh.userData.action = action;
    controls.push(mesh);
  }
  const black = finish('#17151c', 0.18, 0.28);
  const rubber = finish('#232128', 0, 0.82);
  const metal = finish('#d6d7dc', 0.98, 0.19);
  const brushed = finish('#98939a', 0.86, 0.3);
  const butter = finish('#e3ac43', 0.24, 0.34);
  const wine = finish('#87334f', 0.22, 0.29);
  const ivory = finish('#ede4cf', 0.1, 0.36);
  const mark = finish('#302936', 0, 0.65);
  for (const x of [-2.21, 2.21])
    for (const z of [-1.58, 1.58]) cylinder(0.25, 0.16, rubber, x, -0.14, z);
  box(5.64, 0.34, 4.4, 0.15, black, 0, 0.04, 0);
  box(5.65, 0.43, 4.4, 0.15, butter, 0, 0.21, 0);
  for (const x of [-2.57, 2.57])
    for (const z of [-1.96, 1.96]) {
      cylinder(0.059, 0.025, brushed, x, 0.427, z);
      box(0.072, 0.006, 0.012, 0.003, mark, x, 0.442, z).rotation.y = 0.6;
    }
  const cx = -0.64,
    cz = -0.1;
  cylinder(1.95, 0.11, black, cx, 0.46, cz, deck, 160);
  cylinder(1.92, 0.092, metal, cx, 0.54, cz, deck, 160);
  cylinder(1.89, 0.055, rubber, cx, 0.6, cz, deck, 160);
  // Machined strobe dots along the platter lip.
  const dotGeometry = new THREE.BoxGeometry(0.029, 0.04, 0.018);
  geometries.push(dotGeometry);
  const dots = new THREE.InstancedMesh(dotGeometry, black, 180);
  const pin = new THREE.Object3D();
  for (let i = 0; i < 180; i++) {
    const a = (i * Math.PI) / 90;
    pin.position.set(cx + Math.sin(a) * 1.92, 0.548, cz + Math.cos(a) * 1.92);
    pin.rotation.y = a;
    pin.updateMatrix();
    dots.setMatrixAt(i, pin.matrix);
  }
  deck.add(dots);
  const groove = vinylSurface();
  maps.push(groove);
  const disc = face(1.844, finish('#ffffff', 0.17, 0.3, { map: groove }), cx, 0.635, cz);
  const labels = releases.map(labelSurface);
  maps.push(...labels);
  const printed = finish('#ffffff', 0.02, 0.73, { map: labels[0] });
  const label = face(0.596, printed, cx, 0.644, cz);
  cylinder(0.046, 0.11, metal, cx, 0.684, cz);
  control(disc, 'play');
  control(label, 'play');

  const ax = 1.94,
    az = -1.27;
  cylinder(0.43, 0.12, black, ax, 0.49, az);
  cylinder(0.32, 0.18, brushed, ax, 0.62, az);
  cylinder(0.25, 0.2, metal, ax, 0.76, az);
  const arm = new THREE.Group();
  arm.position.set(ax, 0.88, az);
  deck.add(arm);
  box(0.4, 0.23, 0.43, 0.06, black, 0, 0, 0, arm);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, -0.58),
    new THREE.Vector3(0, 0.02, 0.48),
    new THREE.Vector3(-0.03, 0, 1.32),
    new THREE.Vector3(-0.29, -0.075, 1.77),
    new THREE.Vector3(-0.39, -0.08, 2.14),
  ]);
  part(new THREE.TubeGeometry(curve, 56, 0.055, 16, false), metal, 0, 0, 0, arm);
  const weight = cylinder(0.166, 0.38, brushed, 0, 0, -0.46, arm);
  weight.rotation.x = Math.PI / 2;
  for (let i = 0; i < 5; i++)
    cylinder(0.169, 0.016, black, 0, 0, -0.59 + i * 0.05, arm).rotation.x = Math.PI / 2;
  const head = box(0.23, 0.12, 0.4, 0.035, black, -0.42, -0.09, 2.18, arm);
  head.rotation.y = -0.23;
  box(0.14, 0.07, 0.17, 0.022, wine, -0.44, -0.17, 2.29, arm);
  control(head, 'play');
  cylinder(0.11, 0.29, black, ax - 0.1, 0.59, az + 1.36);
  lettering('G.B.   /   STEREO', 1.87, -1.91, 1.04, '#302333');
  lettering('33⅓  RPM', -2.1, 1.94, 0.82, '#302333');
  const buttons = [];
  for (const [i, action] of ['prev', 'play', 'next'].entries()) {
    const x = 1.05 + i * 0.53;
    box(0.48, 0.06, 0.47, 0.058, black, x, 0.448, 1.54);
    const keycap = box(0.408, 0.095, 0.39, 0.05, i === 1 ? wine : ivory, x, 0.505, 1.54);
    buttons.push(keycap);
    control(keycap, action);
    lettering(['PREV', 'PLAY', 'NEXT'][i], x, 1.91, 0.43, '#302333', 0.1);
    const symbol = new THREE.Shape();
    symbol.moveTo(-0.06, -0.069);
    symbol.lineTo(0.061, 0);
    symbol.lineTo(-0.06, 0.069);
    symbol.closePath();
    const glyphMaterial = i === 1 ? ivory : mark;
    const glyph = part(new THREE.ShapeGeometry(symbol), glyphMaterial, 0, 0.05, 0, keycap);
    glyph.rotation.x = -Math.PI / 2;
    if (i === 0) glyph.rotation.z = Math.PI;
    if (i !== 1) box(0.025, 0.008, 0.14, 0.002, mark, i === 0 ? -0.085 : 0.085, 0.05, 0, keycap);
  }
  for (let i = 0; i < 9; i++) box(0.49, 0.012, 0.023, 0.008, mark, 2.32, 0.429, 0.28 + i * 0.073);

  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.19 });
  materials.push(shadowMat);
  const ground = part(new THREE.PlaneGeometry(30, 30), shadowMat, 0, -0.24, 0, scene);
  ground.rotation.x = -Math.PI / 2;
  ground.castShadow = false;
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function hit(event) {
    pointer.set(
      (event.offsetX * 2) / canvas.clientWidth - 1,
      1 - (event.offsetY * 2) / canvas.clientHeight
    );
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(controls, false)[0]?.object.userData.action;
  }
  let pressed = null,
    downX = 0,
    downY = 0;
  function down(event) {
    pressed = event.isPrimary && event.button === 0 ? hit(event) : null;
    downX = event.clientX;
    downY = event.clientY;
  }
  function up(event) {
    const action = hit(event);
    if (
      pressed &&
      action === pressed &&
      Math.hypot(event.clientX - downX, event.clientY - downY) < 9
    )
      onAction(action);
    pressed = null;
  }
  function hover(event) {
    if (event.pointerType === 'mouse') host.style.cursor = hit(event) ? 'pointer' : '';
  }
  function lost(event) {
    event.preventDefault();
    released = true;
    cancelAnimationFrame(frame);
    onLoss();
  }
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointermove', hover);
  canvas.addEventListener('webglcontextlost', lost);
  let running = false,
    reduced = false,
    visible = true,
    frame = 0,
    last = 0,
    blend = 0,
    speed = 0,
    released = false;
  function draw(now) {
    frame = 0;
    if (!visible || document.hidden || released) return;
    const dt = Math.min(0.055, (now - (last || now)) / 1000);
    last = now;
    const target = running ? 1 : 0;
    blend = reduced ? target : THREE.MathUtils.damp(blend, target, 5.6, dt);
    speed = reduced ? 0 : THREE.MathUtils.damp(speed, target, 4.1, dt);
    arm.rotation.y = -0.63 * blend;
    arm.rotation.x = blend * 0.033;
    label.rotation.z -= (speed * dt * 2 * Math.PI * 33.333) / 60;
    buttons[1].position.y = 0.505 - 0.027 * blend;
    renderer.render(scene, camera);
    if (!reduced && (running || speed > 0.002 || Math.abs(blend - target) > 0.002))
      frame = requestAnimationFrame(draw);
  }
  function invalidate() {
    if (!frame && visible && !released) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    const halfWidth = 4.33,
      halfHeight = (halfWidth * h) / w;
    Object.assign(camera, {
      left: -halfWidth,
      right: halfWidth,
      top: halfHeight,
      bottom: -halfHeight,
    });
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    invalidate();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    invalidate();
  });
  io.observe(host);
  document.addEventListener('visibilitychange', invalidate);
  renderer.render(scene, camera);
  return {
    update(index, playing, reduceMotion) {
      if (printed.map !== labels[index]) {
        printed.map = labels[index];
        label.rotation.z = 0;
      }
      running = playing;
      reduced = Boolean(reduceMotion);
      invalidate();
    },
    dispose() {
      released = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', invalidate);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointermove', hover);
      canvas.removeEventListener('webglcontextlost', lost);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      maps.forEach((m) => m.dispose());
      dots.dispose();
      key.shadow.map?.dispose();
      lighting.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
