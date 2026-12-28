"use client";

import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { ActionLink } from "@/components/action-link";
import type { Project } from "@/content/projects";

// Three.js n'est chargé que dans le navigateur.
const ProjectsScene = dynamic(() => import("./projects-scene"), {
  ssr: false,
});

/** Délai minimal entre deux changements de projet à la molette. */
const WHEEL_PAUSE = 520;

type ProjectsViewProps = {
  projects: Project[];
  /** Rang du projet affiché à l'ouverture (0 pour le premier). */
  start?: number;
};

/**
 * Le carrousel, ouvert sur le projet nommé dans l'adresse (« ?projet=… »).
 * C'est ce qui ramène au bon projet quand on revient d'une fiche.
 *
 * Le site garde en mémoire l'état d'une page quittée. La clé le remet à
 * zéro quand on arrive par un lien, pour que l'adresse décide seule ; avec
 * le bouton Précédent du navigateur, l'état d'avant est retrouvé tel quel.
 */
export function ProjectsFromUrl({ projects }: { projects: Project[] }) {
  const slug = useSearchParams().get("projet");
  const { bfcacheId } = useRouter();
  const found = projects.findIndex((project) => project.slug === slug);
  return (
    <ProjectsView
      key={bfcacheId}
      projects={projects}
      start={Math.max(found, 0)}
    />
  );
}

export function ProjectsView({ projects, start = 0 }: ProjectsViewProps) {
  // Nombre de pas faits depuis l'ouverture, sans borne : le carrousel
  // boucle, donc le projet affiché est ce nombre ramené entre 0 et le total.
  const [steps, setSteps] = useState(0);
  // Le texte ne s'anime qu'après un premier changement de projet : à
  // l'ouverture, c'est la transition de page qui fait l'entrée.
  const [moved, setMoved] = useState(false);
  const total = projects.length;
  const position = start + steps;
  const index = ((position % total) + total) % total;
  const project = projects[index];

  const step = useCallback((direction: 1 | -1) => {
    setSteps((value) => value + direction);
    setMoved(true);
  }, []);

  // Molette : un cran par projet, avec une pause pour ne pas en sauter.
  const wheel = useRef({ sum: 0, lockedUntil: 0 });
  const onWheel = (event: React.WheelEvent) => {
    const state = wheel.current;
    const now = performance.now();
    if (now < state.lockedUntil) return;
    state.sum += event.deltaY + event.deltaX;
    if (Math.abs(state.sum) < 40) return;
    step(state.sum > 0 ? 1 : -1);
    state.sum = 0;
    state.lockedUntil = now + WHEEL_PAUSE;
  };

  // Glisser, à la souris ou au doigt.
  const drag = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (event: React.PointerEvent) => {
    drag.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: React.PointerEvent) => {
    const start = drag.current;
    drag.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const distance = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    if (Math.abs(distance) < 48) return;
    // Tirer vers la gauche ou vers le haut amène le projet suivant.
    step(distance < 0 ? 1 : -1);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (document.documentElement.dataset.menu === "open") return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") step(1);
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  return (
    <main className="works" onWheel={onWheel}>
      <h1 className="works-title">Projets</h1>

      <div
        className="works-scene"
        aria-hidden
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <ProjectsScene projects={projects} step={position} />
      </div>

      {/* La clé relance l'animation d'entrée à chaque changement de projet. */}
      <section
        key={project.slug}
        className="works-info"
        data-moved={moved}
        aria-live="polite"
      >
        <div className="works-head">
          <h2>{project.name}</h2>
          <ActionLink href={`/projets/${project.slug}`}>Voir le projet</ActionLink>
        </div>
        <ul className="works-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p className="works-summary">{project.summary}</p>
      </section>

      <nav className="works-nav" aria-label="Parcourir les projets">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Projet précédent"
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} size={22} strokeWidth={1.6} />
        </button>
        <p className="works-count">
          {index + 1}
          <span>/{projects.length}</span>
        </p>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Projet suivant"
        >
          <HugeiconsIcon icon={ArrowRight02Icon} size={22} strokeWidth={1.6} />
        </button>
      </nav>
    </main>
  );
}
