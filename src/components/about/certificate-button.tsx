"use client";

import { Cancel01Icon, Certificate01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useRef } from "react";

export type Certificate = {
  src: string;
  width: number;
  height: number;
  /** Description du document, lue par les lecteurs d'écran. */
  alt: string;
  /** Légende affichée sous le certificat. */
  caption: string;
};

/**
 * Bouton « Certificat » : il ouvre le document en grand, par-dessus la page.
 * La fenêtre se ferme avec son bouton, la touche Échap ou un clic à côté.
 */
export function CertificateButton({ certificate }: { certificate: Certificate }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="action action-small"
        onClick={() => dialog.current?.showModal()}
      >
        <span className="action-shape" aria-hidden>
          <span className="action-shape-icon" />
          <span className="action-shape-neck" />
          <span className="action-shape-label" />
        </span>
        <span className="action-icon" aria-hidden>
          <HugeiconsIcon icon={Certificate01Icon} size={18} strokeWidth={1.7} />
        </span>
        <span className="action-label">Certificat</span>
      </button>

      <dialog
        ref={dialog}
        className="cert-dialog"
        aria-label={certificate.caption}
        onClick={(event) => {
          // Un clic sur le fond sombre, hors du document, ferme la fenêtre.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <figure>
          <Image
            src={certificate.src}
            alt={certificate.alt}
            width={certificate.width}
            height={certificate.height}
            sizes="(max-width: 1200px) 94vw, 1120px"
          />
          <figcaption>
            <span>{certificate.caption}</span>
            <button
              type="button"
              className="cert-close"
              onClick={() => dialog.current?.close()}
            >
              Fermer
              <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.6} />
            </button>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
