"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";

import { ActionLink } from "@/components/action-link";
import type { Service } from "@/content/services";

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Accordéon horizontal : une colonne par service. Chaque colonne porte son
 * titre couché ; celle qu'on clique s'élargit et montre sa carte, les
 * autres se referment.
 */
type ServicesAccordionProps = {
  services: Service[];
  /** Rang du service ouvert à l'arrivée (0 pour le premier). */
  start?: number;
};

/**
 * L'accordéon, ouvert sur le service lié au projet nommé dans l'adresse
 * (« ?projet=… »). C'est ce qui rouvre la bonne carte au retour d'une fiche.
 */
export function ServicesFromUrl({ services }: { services: Service[] }) {
  const slug = useSearchParams().get("projet");
  // La clé : voir la même remarque dans le carrousel des projets.
  const { bfcacheId } = useRouter();
  const found = services.findIndex(
    (service) => service.proof.href === `/projets/${slug}`,
  );
  return (
    <ServicesAccordion
      key={bfcacheId}
      services={services}
      start={Math.max(found, 0)}
    />
  );
}

export function ServicesAccordion({
  services,
  start = 0,
}: ServicesAccordionProps) {
  const [open, setOpen] = useState(start);
  const id = useId();

  return (
    <div className="services-rail">
      {services.map((service, index) => {
        const isOpen = index === open;
        return (
          <section key={service.title} className="service" data-open={isOpen}>
            <button
              type="button"
              className="service-tab"
              aria-expanded={isOpen}
              aria-controls={`${id}-${index}`}
              onClick={() => setOpen(index)}
            >
              <span className="service-title">{service.title}</span>
              <span className="service-num">Service {index + 1}</span>
            </button>

            <div
              id={`${id}-${index}`}
              className="service-panel"
              inert={!isOpen}
            >
              <article className="service-card">
                <p className="service-card-row">
                  <strong>
                    {pad(index + 1)} / {pad(services.length)}
                  </strong>
                  <span>{service.title}</span>
                </p>

                <div className="service-card-main">
                  <h2>{service.headline}</h2>
                  <p>{service.detail}</p>
                  <ul className="service-tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                <div className="service-card-foot">
                  <p>{service.proof.text}</p>
                  {/* « depuis » dit à la fiche de ramener ici, et non à Projets. */}
                  <ActionLink
                    href={`${service.proof.href}?depuis=services`}
                    tone="ink"
                  >
                    Voir le projet
                  </ActionLink>
                </div>
              </article>
            </div>
          </section>
        );
      })}
    </div>
  );
}
