import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

import { site } from "@/content/site";

type MenuListProps = {
  /** Adresse de la page affichée : son lien reçoit le point à droite. */
  current: string;
  onNavigate?: () => void;
  id?: string;
  inert?: boolean;
};

/** Liens du menu. Au survol, une flèche entre par la gauche et pousse le mot. */
export function MenuList({ current, onNavigate, id, inert }: MenuListProps) {
  return (
    <ul id={id} className="menu-links" inert={inert}>
      {site.nav.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="menu-link"
            aria-current={current === item.href ? "page" : undefined}
            onClick={onNavigate}
          >
            <span className="menu-arrow" aria-hidden>
              <HugeiconsIcon icon={ArrowRight02Icon} strokeWidth={1.8} />
            </span>
            <span className="menu-label">{item.label}</span>
            <span className="menu-dot" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
