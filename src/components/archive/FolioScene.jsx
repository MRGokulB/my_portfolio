import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { DoubleSide, MathUtils, SRGBColorSpace, Vector2 } from "three";

const vertex = `
uniform vec2 uPointer;
uniform float uFold;
varying vec2 vUv;
varying float vShade;
void main(){
 vUv=uv;
 vec3 p=position;
 float corner=pow(smoothstep(.45,1.,uv.x)*smoothstep(.0,.75,1.-uv.y),2.);
 p.z+=corner*uFold+sin(uv.x*3.14159)*uPointer.x*.09;
 p.x-=corner*uFold*.13;
 p.y+=corner*uFold*.12;
 vShade=1.-corner*.10;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
const fragment = `
uniform sampler2D uImage;
uniform vec2 uCover;
varying vec2 vUv;
varying float vShade;
void main(){
 vec2 fit=vec2(vUv.x*uCover.x,vUv.y*uCover.y+1.-uCover.y);
 vec4 image=texture2D(uImage,fit);
 gl_FragColor=vec4(image.rgb*vShade,image.a);
 #include <colorspace_fragment>
}`;
function Artifact({
  project,
  pointer,
  progress,
  visible,
  onReady,
  onFailure,
  onFrame,
}) {
  const texture = useTexture(project.image),
    mesh = useRef(null),
    pointerTarget = useRef(new Vector2());
  const { gl, invalidate, viewport } = useThree();
  const uniforms = useMemo(
    () => ({
      uImage: { value: texture },
      uPointer: { value: new Vector2() },
      uFold: { value: 0.3 },
      uCover: { value: new Vector2(1, 1) },
    }),
    [texture],
  );
  useEffect(() => {
    texture.colorSpace = SRGBColorSpace;
    texture.needsUpdate = true;
    const imageAspect = texture.image.width / texture.image.height,
      aspect = viewport.width / viewport.height;
    uniforms.uCover.value.set(
      Math.min(1, aspect / imageAspect),
      Math.min(1, imageAspect / aspect),
    );
    invalidate();
  }, [texture, viewport.width, viewport.height, uniforms, invalidate]);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onFailure);
    onReady(invalidate);
    return () => {
      canvas.removeEventListener("webglcontextlost", onFailure);
      onReady(null);
    };
  }, [gl, onFailure, onReady, invalidate]);
  useEffect(() => {
    invalidate();
  }, [visible, invalidate]);
  useFrame((_, delta) => {
    if (!visible || !mesh.current) return;
    const ease = 1 - Math.exp(-Math.min(delta, 0.05) * 9),
      fold = 0.06 + (1 - MathUtils.clamp(progress.current, 0, 1)) * 0.32;
    const values = [pointer.current.x * 0.035, pointer.current.y * 0.025, fold];
    mesh.current.rotation.y = MathUtils.lerp(
      mesh.current.rotation.y,
      values[0],
      ease,
    );
    mesh.current.rotation.x = MathUtils.lerp(
      mesh.current.rotation.x,
      values[1],
      ease,
    );
    uniforms.uPointer.value.lerp(
      pointerTarget.current.set(pointer.current.x, pointer.current.y),
      ease,
    );
    uniforms.uFold.value = MathUtils.lerp(uniforms.uFold.value, fold, ease);
    onFrame?.(uniforms.uFold.value);
    const error = Math.max(
      Math.abs(mesh.current.rotation.y - values[0]),
      Math.abs(mesh.current.rotation.x - values[1]),
      Math.abs(uniforms.uFold.value - fold),
      uniforms.uPointer.value.distanceTo(pointerTarget.current),
    );
    if (error > 0.0005) invalidate();
  });
  return (
    <mesh ref={mesh}>
      <planeGeometry
        args={[viewport.width * 0.97, viewport.height * 0.97, 56, 40]}
      />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
        side={DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
}
export default function FolioScene(props) {
  return (
    <Canvas
      orthographic
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 10], zoom: 100, near: 0.1, far: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      style={{ touchAction: "pan-y" }}
    >
      <Suspense fallback={null}>
        <Artifact {...props} />
      </Suspense>
    </Canvas>
  );
}
