"use client";

/**
 * Une image rendue en trame de caractères (« art ASCII »). L'image est
 * découpée en petites cases ; chaque case affiche un signe, léger là où
 * l'image est sombre, dense là où elle est claire. Le calcul se fait dans
 * la carte graphique, donc l'image peut bouger : elle apparaît ligne par
 * ligne, scintille doucement et s'éclaire sous le curseur.
 */

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type AsciiImageProps = {
  /** Adresse de l'image à tramer. */
  src: string;
  /** Les signes, du plus léger au plus dense. Le premier est une espace. */
  ramp?: string;
  /** Taille d'une case, en pixels : largeur, hauteur. */
  cell?: [number, number];
  /** Niveaux de l'image qui donnent le signe le plus léger et le plus
   *  dense (entre 0 et 1). Les resserrer augmente le contraste. */
  levels?: [number, number];
  /** Éclaircit les tons moyens quand il est sous 1 : utile pour une photo
   *  sombre, dont le sujet resterait sinon presque vide. */
  gamma?: number;
  /** Retourne l'image comme dans un miroir. Les signes, eux, restent à
   *  l'endroit. */
  flip?: boolean;
};

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  uniform sampler2D uAtlas;
  uniform vec2 uSize;
  uniform vec2 uCell;
  uniform vec2 uLevels;
  uniform vec2 uPointer;
  uniform vec3 uInk;
  uniform float uImageAspect;
  uniform float uGlyphs;
  uniform float uGamma;
  uniform float uFlip;
  uniform float uTime;
  uniform float uIntro;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 px = vUv * uSize;
    vec2 id = floor(px / uCell);
    vec2 inCell = fract(px / uCell);
    vec2 centre = (id + 0.5) * uCell / uSize;

    // L'image remplit le cadre sans se déformer, quitte à être rognée.
    float frameAspect = uSize.x / uSize.y;
    vec2 fit = vec2(1.0);
    if (frameAspect > uImageAspect) {
      fit.y = uImageAspect / frameAspect;
    } else {
      fit.x = frameAspect / uImageAspect;
    }
    vec2 uv = (centre - 0.5) * fit + 0.5;
    uv.x = mix(uv.x, 1.0 - uv.x, uFlip);

    // La case lit la moyenne de l'image sur sa surface. La taille de cette
    // surface est donnée à la main : calculée automatiquement, elle se
    // tromperait aux frontières entre cases et y tracerait de fines lignes.
    vec2 span = uCell / uSize * fit;
    vec3 colour = textureGrad(
      uMap, uv, vec2(span.x, 0.0), vec2(0.0, span.y)
    ).rgb;
    float light = dot(colour, vec3(0.299, 0.587, 0.114));
    light = clamp((light - uLevels.x) / (uLevels.y - uLevels.x), 0.0, 1.0);
    light = pow(light, uGamma);

    // Scintillement : quelques cases changent de signe, de temps en temps.
    float flicker = hash(id + floor(uTime * 5.0) * 7.3);
    light += (flicker - 0.5) * 0.07 * step(0.04, light);

    // Sous le curseur, l'image s'éclaire.
    float near = smoothstep(150.0, 0.0, distance(px, uPointer));
    light = clamp(light + near * 0.22 * step(0.04, light), 0.0, 1.0);

    // Apparition : les lignes se dessinent de haut en bas.
    float fromTop = 1.0 - centre.y;
    float shown = step(fromTop + hash(id) * 0.12, uIntro * 1.12);

    float glyph = min(floor(light * uGlyphs), uGlyphs - 1.0);
    // Même précaution pour le dessin du signe : sa netteté suit la taille
    // de la case, sans saut aux frontières.
    vec2 step = vec2(1.0 / uGlyphs, 1.0);
    vec2 across = px / uCell;
    float mark = textureGrad(
      uAtlas,
      vec2((glyph + inCell.x) / uGlyphs, inCell.y),
      dFdx(across) * step,
      dFdy(across) * step
    ).r;

    float alpha = mark * shown * mix(0.72, 1.0, light);
    gl_FragColor = vec4(uInk * alpha, alpha);
  }
`;

/** Les signes dessinés côte à côte dans une image, lue par la carte graphique. */
function buildAtlas(ramp: string) {
  const glyphs = Array.from(ramp);
  const width = 48;
  const height = 80;
  const canvas = document.createElement("canvas");
  canvas.width = width * glyphs.length;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context) {
    context.fillStyle = "#000";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#fff";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `700 ${height * 0.82}px ui-monospace, "DejaVu Sans Mono", Menlo, Consolas, monospace`;
    glyphs.forEach((glyph, i) => {
      context.fillText(glyph, width * (i + 0.5), height * 0.52, width);
    });
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  return { texture, count: glyphs.length };
}

function Screen({
  src,
  ramp = " .,-~=≡#@",
  cell = [7, 12],
  levels = [0.06, 0.82],
  gamma = 1,
  flip = false,
}: AsciiImageProps) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const time = useRef(0);
  const pointer = useRef({ x: -9999, y: -9999 });
  const map = useLoader(THREE.TextureLoader, src);
  const atlas = useMemo(() => buildAtlas(ramp), [ramp]);

  useEffect(() => () => atlas.texture.dispose(), [atlas]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = event.clientX;
      pointer.current.y = event.clientY;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const args = useMemo<[THREE.ShaderMaterialParameters]>(
    () => [
      {
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: {
          uMap: { value: null },
          uAtlas: { value: null },
          uSize: { value: new THREE.Vector2(1, 1) },
          uCell: { value: new THREE.Vector2(7, 12) },
          uLevels: { value: new THREE.Vector2(0, 1) },
          uPointer: { value: new THREE.Vector2(-9999, -9999) },
          uInk: { value: new THREE.Color("#f2f0e6") },
          uImageAspect: { value: 1 },
          uGlyphs: { value: 1 },
          uGamma: { value: 1 },
          uFlip: { value: 0 },
          uTime: { value: 0 },
          uIntro: { value: 0 },
        },
        transparent: true,
        depthTest: false,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
      },
    ],
    [],
  );

  useFrame(({ size, gl }, delta) => {
    time.current += Math.min(delta, 0.05);
    const uniforms = material.current?.uniforms;
    if (!uniforms) return;
    const image = map.image as { width: number; height: number };
    const box = gl.domElement.getBoundingClientRect();
    uniforms.uMap.value = map;
    uniforms.uAtlas.value = atlas.texture;
    uniforms.uGlyphs.value = atlas.count;
    uniforms.uImageAspect.value = image.width / image.height;
    uniforms.uSize.value.set(size.width, size.height);
    uniforms.uCell.value.set(cell[0], cell[1]);
    uniforms.uLevels.value.set(levels[0], levels[1]);
    uniforms.uGamma.value = gamma;
    uniforms.uFlip.value = flip ? 1 : 0;
    // Le curseur, mesuré depuis le coin bas gauche du cadre.
    uniforms.uPointer.value.set(
      pointer.current.x - box.left,
      box.bottom - pointer.current.y,
    );
    uniforms.uTime.value = time.current;
    uniforms.uIntro.value = Math.min(1, time.current / 1.6);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={material} args={args} />
    </mesh>
  );
}

export default function AsciiImage(props: AsciiImageProps) {
  return (
    <Canvas flat dpr={[1, 2]} gl={{ antialias: false, alpha: true }}>
      <Suspense fallback={null}>
        <Screen {...props} />
      </Suspense>
    </Canvas>
  );
}
