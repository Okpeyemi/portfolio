/**
 * Ciel étoilé : positions des étoiles et shaders qui les font scintiller.
 */

/** Générateur pseudo-aléatoire : même graine, même ciel. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type StarField = {
  count: number;
  position: Float32Array;
  /** x : taille ; y : phase du scintillement ; z : éclat. */
  seed: Float32Array;
};

export function buildStars(count = 1300, seed = 7): StarField {
  const random = mulberry32(seed);
  const position = new Float32Array(count * 3);
  const starSeed = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const y = random() * 2 - 1;
    const ring = Math.sqrt(1 - y * y);
    const theta = random() * Math.PI * 2;
    const radius = 26 + random() * 14;
    position[i * 3] = Math.cos(theta) * ring * radius;
    position[i * 3 + 1] = y * radius;
    position[i * 3 + 2] = Math.sin(theta) * ring * radius;
    starSeed[i * 3] = 0.6 + Math.pow(random(), 3) * 1.6;
    starSeed[i * 3 + 1] = random() * Math.PI * 2;
    starSeed[i * 3 + 2] = 0.25 + random() * 0.75;
  }
  return { count, position, seed: starSeed };
}

export const starVertex = /* glsl */ `
uniform float uTime;
uniform float uIntro;
uniform float uDpr;

attribute vec3 aSeed;

varying float vAlpha;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float twinkle = 0.65 + 0.35 * sin(uTime * (0.6 + aSeed.z) + aSeed.y);
  vAlpha = aSeed.z * twinkle * smoothstep(0.0, 0.5, uIntro);
  gl_PointSize = aSeed.x * uDpr * 1.8;
}
`;

export const starFragment = /* glsl */ `
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float falloff = smoothstep(0.25, 0.02, dot(c, c));
  gl_FragColor = vec4(vec3(0.95, 0.94, 0.9) * vAlpha * falloff, vAlpha * falloff);
}
`;
