import type { Metadata } from "next";
import { Suspense } from "react";

import {
  ProjectsFromUrl,
  ProjectsView,
} from "@/components/projects/projects-view";
import { PageTransition } from "@/components/page-transition";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Les projets de Maqsoud Tawaliou : sécurité des agents IA, reconnaissance vocale pour les langues africaines, produits en production.",
  // Adresse de référence : les variantes en « ?projet=… » y renvoient.
  alternates: { canonical: "/projets" },
};

export default function ProjectsPage() {
  return (
    <PageTransition menu="/projets">
      {/* Le projet affiché à l'ouverture se lit dans l'adresse : d'où la
          frontière Suspense, qui garde la page pré-rendue. */}
      <Suspense fallback={<ProjectsView projects={projects} />}>
        <ProjectsFromUrl projects={projects} />
      </Suspense>
    </PageTransition>
  );
}
