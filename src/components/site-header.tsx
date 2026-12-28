"use client";

import {
  Cancel01Icon,
  Download01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { MenuList } from "@/components/menu-list";
import { site } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.menu = open ? "open" : "closed";
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <Link href="/" className="site-name" onClick={() => setOpen(false)}>
        {site.name}
      </Link>

      <div
        className="menu-scrim"
        data-open={open}
        onClick={() => setOpen(false)}
        aria-hidden
      />

      {/* Toujours visible, à gauche du bouton Menu. « download » demande au
          navigateur d'enregistrer le fichier plutôt que de l'ouvrir. */}
      <a
        className="cv-link"
        href={site.cv}
        download
        aria-label="Télécharger mon CV (PDF)"
      >
        <span>CV</span>
        <HugeiconsIcon
          icon={Download01Icon}
          size={19}
          strokeWidth={1.7}
          aria-hidden
        />
      </a>

      <nav className="menu" data-open={open} aria-label="Navigation principale">
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Fermer" : "Menu"}</span>
          <HugeiconsIcon
            icon={open ? Cancel01Icon : Menu01Icon}
            size={22}
            strokeWidth={1.6}
            aria-hidden
          />
        </button>

        <MenuList
          id={panelId}
          inert={!open}
          current={pathname}
          onNavigate={() => setOpen(false)}
        />
      </nav>
    </header>
  );
}
