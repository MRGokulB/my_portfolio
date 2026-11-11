import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import {
  MathUtils,
  MeshBasicMaterial,
  MeshStandardMaterial,
  SRGBColorSpace,
  TextureLoader,
} from 'three';
import { createPanelGeometry, createScreenGeometry, panelSize } from './galleryGeometry';

function cssColor(element, name) {
  const value = getComputedStyle(element).getPropertyValue(name).trim();
  // Canvas resolves CSS Color 4 tokens too; Three's CSS parser expects RGB.
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  return `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`;
}

function slotFor(index, activeIndex, count) {
  const offset = (index - activeIndex + count) % count;
  if (offset === 0) return { x: 0, y: 0.04, z: 0.75, angle: -0.085 };
  if (offset === 1) return { x: 5.25, y: -0.08, z: -1.1, angle: -0.48 };
  return { x: -5.25, y: -0.08, z: -1.1, angle: 0.48 };
}

function Exhibit({ activeIndex, projects, progress, reduced, paused, onReady, onLost }) {
  const { camera, size, invalidate, gl } = useThree();
  const panels = useRef([]);
  const exhibit = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const announced = useRef(false);
  const startingIndex = useRef(activeIndex).current;
  const images = useLoader(
    TextureLoader,
    projects.map((project) => project.image)
  );
  const resources = useMemo(() => {
    const frame = createPanelGeometry();
    const screens = images.map((image) => {
      const texture = image.clone();
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 4);
      texture.needsUpdate = true;
      return {
        texture,
        geometry: createScreenGeometry(image.image.width, image.image.height),
        material: new MeshBasicMaterial({ map: texture, toneMapped: false }),
      };
    });
    const root = gl.domElement;
    const colors = {
      frame: cssColor(root, '--color-gallery-frame'),
      edge: cssColor(root, '--color-gallery-edge'),
      shadow: cssColor(root, '--color-gallery-edge'),
      light: cssColor(root, '--color-gallery-light'),
    };
    return {
      frame,
      screens,
      colors,
      frameMaterials: [
        new MeshStandardMaterial({ color: colors.frame, roughness: 0.4, metalness: 0.17 }),
        new MeshStandardMaterial({ color: colors.edge, roughness: 0.48, metalness: 0.22 }),
      ],
    };
  }, [images, gl]);

  useEffect(
    () => () => {
      resources.frame.dispose();
      resources.frameMaterials.forEach((material) => material.dispose());
      resources.screens.forEach(({ texture, geometry, material }) => {
        texture.dispose();
        geometry.dispose();
        material.dispose();
      });
    },
    [resources]
  );

  useEffect(() => {
    const mobile = size.width < 680;
    camera.zoom = Math.min(size.height / 4.05, (size.width * (mobile ? 0.9 : 0.54)) / 6.05);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, size.height, invalidate]);

  useEffect(() => {
    invalidate();
    if (!announced.current) {
      announced.current = true;
      onReady?.();
    }
  }, [activeIndex, reduced, paused, invalidate, onReady]);

  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event) => {
      event.preventDefault();
      onLost?.();
    };
    canvas.addEventListener('webglcontextlost', lost);
    return () => canvas.removeEventListener('webglcontextlost', lost);
  }, [gl, onLost]);

  useEffect(() => {
    if (reduced || paused) return;
    const canvas = gl.domElement;
    const move = (event) => {
      if (event.pointerType === 'touch') return;
      const bounds = canvas.getBoundingClientRect();
      pointer.current.x = MathUtils.clamp(
        ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
        -1,
        1
      );
      pointer.current.y = MathUtils.clamp(
        ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
        -1,
        1
      );
      invalidate();
    };
    const reset = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
      invalidate();
    };
    const update = (value) => {
      scroll.current = MathUtils.clamp(value, 0, 1);
      invalidate();
    };
    if (progress) update(progress.get());
    const unsubscribe = progress?.on('change', update);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', reset);
    return () => {
      unsubscribe?.();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', reset);
    };
  }, [gl, reduced, paused, progress, invalidate]);

  useFrame((state, delta) => {
    if (paused || document.hidden) return;
    const step = Math.min(delta, 0.05);
    let distance = 0;
    const settle = (object, property, value) => {
      object[property] = reduced ? value : MathUtils.damp(object[property], value, 7.5, step);
      const remaining = Math.abs(object[property] - value);
      if (remaining < 0.00015) object[property] = value;
      distance += remaining;
    };
    if (exhibit.current) {
      settle(
        exhibit.current.rotation,
        'x',
        reduced ? 0 : pointer.current.y * 0.035 - scroll.current * 0.1
      );
      settle(exhibit.current.rotation, 'y', reduced ? 0 : pointer.current.x * 0.065);
    }
    panels.current.forEach((panel, index) => {
      if (!panel) return;
      const target = slotFor(index, activeIndex, projects.length);
      settle(panel.position, 'x', target.x);
      settle(panel.position, 'y', target.y);
      settle(panel.position, 'z', target.z);
      settle(panel.rotation, 'x', reduced ? 0 : 0.025);
      settle(panel.rotation, 'y', reduced ? 0 : target.angle);
    });
    if (!reduced && distance > 0.001) state.invalidate();
  });

  return (
    <>
      <ambientLight intensity={1.65} />
      <directionalLight
        position={[-4, 7, 7]}
        intensity={3.2}
        color={resources.colors.light}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-normalBias={0.025}
        shadow-bias={-0.00015}
      />
      <directionalLight position={[6, 2, -2]} intensity={1.1} color={resources.colors.light} />
      <group ref={exhibit}>
        {projects.map((project, index) => {
          const initial = slotFor(index, startingIndex, projects.length);
          return (
            <group
              key={project.id}
              ref={(node) => {
                panels.current[index] = node;
              }}
              position={[initial.x, initial.y, initial.z]}
              rotation={[reduced ? 0 : 0.025, reduced ? 0 : initial.angle, 0]}
              name={project.title}
            >
              <mesh
                geometry={resources.frame}
                material={resources.frameMaterials}
                castShadow
                receiveShadow
                dispose={null}
              />
              <mesh
                geometry={resources.screens[index].geometry}
                material={resources.screens[index].material}
                position={[0, 0, panelSize.depth / 2 + 0.027]}
                dispose={null}
              />
            </group>
          );
        })}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.86, 0]} receiveShadow>
        <planeGeometry args={[30, 18]} />
        <shadowMaterial transparent opacity={0.16} color={resources.colors.shadow} />
      </mesh>
    </>
  );
}

export default function ProductGalleryScene({
  activeIndex = 0,
  projects,
  progress,
  reduced = false,
  paused = false,
  onReady,
  onLost,
}) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0.6, 15], zoom: 90, near: 0.1, far: 80 }}
      dpr={[1, 1.5]}
      frameloop="demand"
      shadows="soft"
      resize={{ scroll: false }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      fallback={null}
      style={{ touchAction: 'pan-y' }}
    >
      <Suspense fallback={null}>
        <Exhibit
          activeIndex={activeIndex}
          projects={projects}
          progress={progress}
          reduced={reduced}
          paused={paused}
          onReady={onReady}
          onLost={onLost}
        />
      </Suspense>
    </Canvas>
  );
}
