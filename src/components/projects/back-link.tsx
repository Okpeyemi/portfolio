"use client";

import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

/**
 * Lien « retour » en haut d'une fiche. Il ramène à la page d'où l'on
 * vient : Services si l'on est arrivé par une carte de service, Projets
 * sinon. L'adresse de retour nomme le projet, pour que la page d'origine
 * se rouvre au bon endroit (la même carte, le même projet du carrousel).
 */
export function BackLink({ slug }: { slug: string }) {
  const from = useSearchParams().get("depuis");
  return from === "services" ? (
    <BackLinkTo href={`/services?projet=${slug}`} label="Services" />
  ) : (
    <BackLinkTo href={`/projets?projet=${slug}`} label="Projets" />
  );
}

/** Le lien lui-même. Sert aussi d'affichage d'attente, vers Projets. */
export function BackLinkTo({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="sheet-back">
      <HugeiconsIcon icon={ArrowLeft02Icon} size={22} strokeWidth={1.6} />
      {label}
    </Link>
  );
}
