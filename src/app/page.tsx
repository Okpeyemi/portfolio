import { Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Metadata } from "next";

import { AsciiStage } from "@/components/ascii/ascii-stage";
import { PageTransition } from "@/components/page-transition";
import { StarfieldStage } from "@/components/sky/starfield-stage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const { home } = site;
  const [firstWord, secondWord] = home.words;

  return (
    <PageTransition menu="/">
      <main className="hero">
        <h1 className="sr-only">{home.heading}</h1>

        <StarfieldStage />

        {/* Un baobab en trame de caractères de chaque côté ; celui de
            gauche est le même, retourné comme dans un miroir. */}
        <AsciiStage
          className="hero-tree hero-tree-left"
          src="/baobab.webp"
          cell={[5, 9]}
          levels={[0.06, 0.85]}
          gamma={0.85}
          flip
        />
        <AsciiStage
          className="hero-tree hero-tree-right"
          src="/baobab.webp"
          cell={[5, 9]}
          levels={[0.06, 0.85]}
          gamma={0.85}
        />

        {/* Le texte, centré dans l'écran. */}
        <div className="hero-type">
          <p className="hero-words" aria-hidden>
            <span className="hero-word">{firstWord}</span>
            <span className="hero-word">{secondWord}</span>
          </p>
          <p className="hero-tagline">{home.tagline}</p>
        </div>

        <footer className="hero-foot">
          <p>
            <HugeiconsIcon icon={Location01Icon} size={18} aria-hidden />
            {site.location}
          </p>
        </footer>
      </main>
    </PageTransition>
  );
}
