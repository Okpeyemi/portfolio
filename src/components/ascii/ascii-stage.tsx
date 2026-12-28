"use client";

import dynamic from "next/dynamic";

import type { AsciiImageProps } from "./ascii-image";

// Three.js n'est chargé que dans le navigateur.
const AsciiImage = dynamic(() => import("./ascii-image"), { ssr: false });

/** Cadre de l'image tramée. Sa taille et sa place viennent de `className`. */
export function AsciiStage({
  className,
  ...image
}: AsciiImageProps & { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <AsciiImage {...image} />
    </div>
  );
}
