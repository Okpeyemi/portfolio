"use client";

import dynamic from "next/dynamic";

// Three.js n'est chargé que dans le navigateur.
const Starfield = dynamic(() => import("./starfield"), { ssr: false });

export function StarfieldStage() {
  return (
    <div className="hero-sky" aria-hidden>
      <Starfield />
    </div>
  );
}
