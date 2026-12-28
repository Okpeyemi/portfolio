"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { buildStars, starFragment, starVertex } from "./stars";

/** Les étoiles seules, à poser dans n'importe quelle scène. */
export function Stars() {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const time = useRef(0);
  const field = useMemo(() => buildStars(), []);
  const args = useMemo<[THREE.ShaderMaterialParameters]>(
    () => [
      {
        vertexShader: starVertex,
        fragmentShader: starFragment,
        uniforms: {
          uTime: { value: 0 },
          uIntro: { value: 0 },
          uDpr: { value: 1 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
      },
    ],
    [],
  );

  useFrame(({ viewport }, delta) => {
    time.current += Math.min(delta, 0.05);
    // Le ciel dérive très lentement.
    if (points.current) points.current.rotation.y = time.current * 0.008;
    if (!material.current) return;
    material.current.uniforms.uTime.value = time.current;
    material.current.uniforms.uIntro.value = Math.min(1, time.current / 2);
    material.current.uniforms.uDpr.value = viewport.dpr;
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[field.position, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[field.seed, 3]} />
      </bufferGeometry>
      <shaderMaterial ref={material} args={args} />
    </points>
  );
}

/** Ciel étoilé de l'accueil : des points Three.js qui scintillent. */
export default function Starfield() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 32, near: 0.1, far: 120, position: [0, 2, 12.4] }}
      gl={{ antialias: false, alpha: true }}
    >
      <Stars />
    </Canvas>
  );
}
