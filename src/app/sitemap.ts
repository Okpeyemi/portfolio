import type { MetadataRoute } from "next";

import { projects } from "@/content/projects";
import { site } from "@/content/site";

/** Plan du site pour les moteurs de recherche : les pages du menu, puis
 *  une ligne par fiche projet. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = site.nav.map((item) => ({
    url: `${site.url}${item.href === "/" ? "" : item.href}`,
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const sheets = projects.map((project) => ({
    url: `${site.url}/projets/${project.slug}`,
    priority: 0.6,
  }));
  return [...pages, ...sheets];
}
