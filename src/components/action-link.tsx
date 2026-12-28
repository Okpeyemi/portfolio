import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import Link from "next/link";

type ActionLinkProps = {
  href: string;
  children: string;
  /** Lien vers un autre site : il s'ouvre dans un nouvel onglet. */
  external?: boolean;
  /** « ink » : bouton sombre, à poser sur un fond clair. */
  tone?: "paper" | "ink";
  /** Icône à la place de la flèche habituelle. */
  icon?: IconSvgElement;
};

/**
 * Bouton d'action : l'icône dans son carré, soudée au bloc du texte.
 * Au survol, le carré s'écarte mais reste relié au texte par un pont,
 * comme une matière qui s'étire.
 *
 * La forme (carré, pont, bloc du texte) est dessinée à part, sous le
 * contenu : c'est elle seule qui reçoit le filtre « matière », défini une
 * fois dans la page par <ActionGoo />. Le texte et l'icône restent nets.
 */
export function ActionLink({
  href,
  children,
  external = false,
  tone = "paper",
  icon,
}: ActionLinkProps) {
  const className = tone === "ink" ? "action action-ink" : "action";
  const content = (
    <>
      <span className="action-shape" aria-hidden>
        <span className="action-shape-icon" />
        <span className="action-shape-neck" />
        <span className="action-shape-label" />
      </span>
      <span className="action-icon" aria-hidden>
        <HugeiconsIcon
          icon={icon ?? (external ? ArrowUpRight01Icon : ArrowRight02Icon)}
          size={20}
          strokeWidth={1.8}
        />
      </span>
      <span className="action-label">{children}</span>
    </>
  );

  // Une adresse e-mail ouvre la messagerie : pas de nouvel onglet.
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

/**
 * Filtre « matière » : il floute la forme puis en durcit le bord, ce qui
 * fond en courbes la jonction entre le carré, le pont et le bloc du texte.
 * À poser une seule fois dans la page.
 */
export function ActionGoo() {
  return (
    <svg className="action-goo" width="0" height="0" aria-hidden>
      <defs>
        <filter
          id="action-goo"
          x="-25%"
          y="-40%"
          width="150%"
          height="180%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.2" />
          <feColorMatrix
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
          />
        </filter>
      </defs>
    </svg>
  );
}
