import { ArrowDown02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";

import { site } from "@/content/site";

type MenuPath = (typeof site.nav)[number]["href"];

type PageTransitionProps = {
  children: ReactNode;
  /** Place de la page dans le menu. Elle décide où mène la flèche du bas :
   *  vers la page suivante du menu, et après la dernière, vers la première.
   *  Sans elle, la page n'a pas de flèche. */
  menu?: MenuPath;
};

/**
 * Enveloppe d'une page. C'est elle qui s'anime quand on change de page :
 * l'ancienne sort (« page-out »), la nouvelle entre (« page-in »). Le
 * mouvement lui-même est décrit dans globals.css.
 */
export function PageTransition({ children, menu }: PageTransitionProps) {
  const position = site.nav.findIndex((item) => item.href === menu);
  const next =
    position === -1 ? null : site.nav[(position + 1) % site.nav.length];

  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="page">
        {children}
        {next && (
          <Link
            href={next.href}
            className="next-page"
            aria-label={`Page suivante : ${next.label}`}
          >
            <span className="next-page-label" aria-hidden>
              {next.label}
            </span>
            <span className="next-page-arrow" aria-hidden>
              <HugeiconsIcon icon={ArrowDown02Icon} size={22} strokeWidth={1.6} />
            </span>
          </Link>
        )}
      </div>
    </ViewTransition>
  );
}
