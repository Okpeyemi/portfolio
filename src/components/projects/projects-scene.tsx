"use client";

/**
 * Carrousel des projets : des cartes incurvées rangées en diagonale.
 * La carte du projet affiché est au centre ; la précédente attend en bas
 * à gauche, la suivante en haut à droite. Le carrousel boucle : après le
 * dernier projet vient le premier, et inversement.
 */

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { Stars } from "@/components/sky/starfield";
import type { Project } from "@/content/projects";

import { CARD_HEIGHT, CARD_WIDTH, drawCard } from "./card-texture";

const CARD_W = 3.7;
const CARD_H = (CARD_W * CARD_HEIGHT) / CARD_WIDTH;
/** Rayon de courbure des cartes : plus il est petit, plus elles sont bombées. */
const BEND_RADIUS = 5.2;

/** Rectangle courbé comme un morceau de cylindre, bombé vers le visiteur. */
function buildCardGeometry() {
  const geometry = new THREE.PlaneGeometry(CARD_W, CARD_H, 48, 1);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const angle = position.getX(i) / BEND_RADIUS;
    position.setX(i, Math.sin(angle) * BEND_RADIUS);
    position.setZ(i, (Math.cos(angle) - 1) * BEND_RADIUS);
  }
  geometry.computeVertexNormals();
  return geometry;
}

type DeckProps = {
  projects: Project[];
  /** Nombre de pas faits depuis le premier projet. Il n'est pas borné :
   *  après le dernier projet, on continue vers le premier. */
  step: number;
};

function Deck({ projects, step }: DeckProps) {
  const geometry = useMemo(() => buildCardGeometry(), []);
  const [textures, setTextures] = useState<THREE.Texture[] | null>(null);
  const cards = useRef<(THREE.Mesh | null)[]>([]);
  const group = useRef<THREE.Group>(null);
  /** Position du carrousel, qui rattrape en douceur le projet demandé. Elle
   *  part un peu avant lui : c'est le petit élan de l'ouverture. */
  const cursor = useRef(step - 1.4);
  const pointer = useRef({ x: 0, y: 0 });

  // Les cartes sont dessinées une fois les polices du site chargées.
  useEffect(() => {
    let cancelled = false;
    let built: THREE.Texture[] = [];
    const style = getComputedStyle(document.documentElement);
    const fonts = {
      display: style.getPropertyValue("--font-bricolage") || "sans-serif",
      text: style.getPropertyValue("--font-figtree") || "sans-serif",
    };
    Promise.all([
      document.fonts.load(`800 120px ${fonts.display}`),
      document.fonts.load(`600 52px ${fonts.display}`),
      document.fonts.load(`500 32px ${fonts.text}`),
    ])
      .catch(() => undefined)
      .then(() => {
        if (cancelled) return;
        built = projects.map((project, position) =>
          drawCard(project, position, projects.length, fonts),
        );
        setTextures(built);
      });
    return () => {
      cancelled = true;
      built.forEach((texture) => texture.dispose());
    };
  }, [projects]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(({ size, camera }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    cursor.current += (step - cursor.current) * (1 - Math.exp(-delta * 5.5));
    const total = projects.length;

    // Écran étroit : la caméra recule juste assez pour que la carte du
    // centre occupe presque toute la largeur, et le carrousel remonte pour
    // laisser le bas de l'écran au texte.
    const aspect = size.width / size.height;
    const fit = Math.max(1, 0.86 / aspect);
    camera.position.set(0, 0, 9 * fit);
    if (group.current) {
      group.current.position.y = 0.55 + (fit - 1) * 1.05;
    }
    // Sur un écran étroit, les voisines montent et descendent moins : elles
    // restent entre le titre et le texte.
    const rise = THREE.MathUtils.lerp(
      1.35,
      0.8,
      THREE.MathUtils.clamp((fit - 1) * 2, 0, 1),
    );

    cards.current.forEach((card, i) => {
      if (!card) return;
      // Écart au centre, ramené au plus court chemin autour de la boucle :
      // après la dernière carte, la première revient par le haut à droite.
      const raw = i - cursor.current;
      const d = raw - Math.round(raw / total) * total;
      const away = Math.min(Math.abs(d), 1);
      // La carte du centre s'incline légèrement vers le curseur.
      const lean = 1 - away;
      card.position.set(d * 2.75, d * rise, -Math.abs(d) * 1.5);
      card.rotation.set(
        -pointer.current.y * 0.07 * lean,
        -d * 0.5 + pointer.current.x * 0.1 * lean,
        d * -0.035,
      );
      card.scale.setScalar(1 - away * 0.42);
      const material = card.material as THREE.MeshBasicMaterial;
      // Au-delà des voisines immédiates, les cartes s'effacent.
      material.opacity = THREE.MathUtils.clamp((1.85 - Math.abs(d)) / 0.6, 0, 1);
      card.visible = material.opacity > 0.01;
      // Les cartes éloignées passent derrière : elles sont aussi assombries.
      material.color.setScalar(1 - away * 0.28);
    });
  });

  if (!textures) return null;

  return (
    <group ref={group}>
      {projects.map((project, i) => (
        <mesh
          key={project.slug}
          geometry={geometry}
          ref={(mesh) => {
            cards.current[i] = mesh;
          }}
          visible={false}
        >
          <meshBasicMaterial
            map={textures[i]}
            side={THREE.DoubleSide}
            transparent
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function ProjectsScene({ projects, step }: DeckProps) {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      camera={{ fov: 32, near: 0.1, far: 120, position: [0, 0, 9] }}
      gl={{ antialias: true, alpha: true }}
    >
      <Stars />
      <Deck projects={projects} step={step} />
    </Canvas>
  );
}
