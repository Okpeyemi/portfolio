import type { MetadataRoute } from "next";

import { site } from "@/content/site";

/** Consignes aux moteurs de recherche : tout le site peut être parcouru. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
