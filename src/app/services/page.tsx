import type { Metadata } from "next";
import { Suspense } from "react";

import {
  ServicesAccordion,
  ServicesFromUrl,
} from "@/components/services/services-accordion";
import { PageTransition } from "@/components/page-transition";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Ce que Maqsoud Tawaliou peut faire pour vous : agents LLM et RAG, sécurité des agents IA, reconnaissance vocale, produits full-stack.",
  // Adresse de référence : les variantes en « ?projet=… » y renvoient.
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageTransition menu="/services">
      <main className="services">
        <h1 className="sr-only">Services</h1>
        {/* Le service ouvert à l'arrivée se lit dans l'adresse : d'où la
            frontière Suspense, qui garde la page pré-rendue. */}
        <Suspense fallback={<ServicesAccordion services={services} />}>
          <ServicesFromUrl services={services} />
        </Suspense>
      </main>
    </PageTransition>
  );
}
