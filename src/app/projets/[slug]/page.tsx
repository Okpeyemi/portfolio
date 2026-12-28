import {
  Add01Icon,
  ArrowUp02Icon,
  MinusSignIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ActionLink } from "@/components/action-link";
import { PageTransition } from "@/components/page-transition";
import { BackLink, BackLinkTo } from "@/components/projects/back-link";
import { projects } from "@/content/projects";

/** Une fiche par projet, toutes connues à la construction du site. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projets/${project.slug}` },
  };
}

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * La page ne lit pas elle-même l'adresse : elle la confie à la fiche, placée
 * dans une frontière Suspense. C'est ce qui garde instantané le passage
 * d'une fiche à l'autre (voir la documentation de Next.js sur ce point).
 */
export default function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  return (
    <PageTransition menu="/projets">
      <Suspense fallback={<main className="sheet" />}>
        <ProjectSheet params={params} />
      </Suspense>
    </PageTransition>
  );
}

async function ProjectSheet({
  params,
}: Pick<PageProps<"/projets/[slug]">, "params">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const project = projects[index];
  const total = projects.length;
  // Comme le carrousel, les fiches bouclent : après la dernière, la première.
  const next = projects[(index + 1) % total];

  return (
    <main className="sheet" id="haut">
      {/* Barre de lecture : elle s'allonge à mesure qu'on descend la page. */}
      <div className="sheet-progress" aria-hidden />

      <nav className="sheet-top" aria-label="Retour">
        {/* Le retour dépend de la page d'où l'on vient, lue dans l'adresse :
            d'où la frontière Suspense, qui garde la fiche pré-rendue. */}
        <Suspense
          fallback={
            <BackLinkTo href={`/projets?projet=${slug}`} label="Projets" />
          }
        >
          <BackLink slug={slug} />
        </Suspense>
        <p className="works-count">
          {index + 1}
          <span>/{total}</span>
        </p>
      </nav>

      {/* L'affiche du projet, la même que sur la carte du carrousel. */}
      <header className="sheet-poster">
        <p className="sheet-poster-row">
          <strong>
            {pad(index + 1)} / {pad(total)}
          </strong>
          <span>{project.kind}</span>
        </p>
        <div className="sheet-poster-main">
          <h1>{project.name}</h1>
          <p>{project.tagline}</p>
        </div>
        <p className="sheet-poster-row sheet-poster-foot">
          <span>{project.proof}</span>
          <strong>{project.year}</strong>
        </p>
      </header>

      <section className="sheet-meta">
        <ul className="works-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p>{project.context}</p>
      </section>

      <section className="sheet-body">
        <div className="sheet-intro">
          <h2>{project.hook}</h2>
          <p>{project.summary}</p>
          {project.links.length > 0 && (
            <ul className="sheet-links">
              {project.links.map((link) => (
                <li key={link.href}>
                  <ActionLink href={link.href} external>
                    {link.label}
                  </ActionLink>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Volets : un seul ouvert à la fois, le premier à l'arrivée. */}
        <div className="sheet-accordion">
          {project.sections.map((section, position) => (
            <details key={section.title} name="fiche" open={position === 0}>
              <summary>
                {section.title}
                <span className="sheet-plus" aria-hidden>
                  <HugeiconsIcon icon={Add01Icon} size={22} strokeWidth={1.6} />
                </span>
                <span className="sheet-minus" aria-hidden>
                  <HugeiconsIcon
                    icon={MinusSignIcon}
                    size={22}
                    strokeWidth={1.6}
                  />
                </span>
              </summary>
              <p>{section.body}</p>
            </details>
          ))}
        </div>
      </section>

      {project.figures.length > 0 && (
        <section className="sheet-figures" aria-label="Chiffres clés">
          {project.figures.map((figure) => (
            <p key={figure.label}>
              <strong>{figure.value}</strong>
              <span>{figure.label}</span>
            </p>
          ))}
        </section>
      )}

      <footer className="sheet-next">
        <p className="sheet-next-label">Projet suivant</p>
        <div className="sheet-next-row">
          <Link href={`/projets/${next.slug}`} className="sheet-next-name">
            {next.name}
          </Link>
          <ActionLink href={`/projets/${next.slug}`}>Voir le projet</ActionLink>
        </div>
        <a href="#haut" className="sheet-up">
          Haut de page
          <HugeiconsIcon icon={ArrowUp02Icon} size={18} strokeWidth={1.6} />
        </a>
      </footer>
    </main>
  );
}
