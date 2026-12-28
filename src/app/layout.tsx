import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { Suspense } from "react";

import { ActionGoo } from "@/components/action-link";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";

import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

const text = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Base des adresses relatives : image de partage, adresses de référence.
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [...site.keywords],
  category: "technology",
  // Aperçu affiché quand le site est partagé (LinkedIn, WhatsApp, X…). Le
  // titre et la description de chaque page y sont repris automatiquement ;
  // l'image est le fichier opengraph-image.jpg de ce dossier.
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/** Couleur de la barre du navigateur sur téléphone : le noir du site. */
export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

/**
 * Fiche d'identité lue par les moteurs de recherche : qui vous êtes, votre
 * métier, votre ville et vos profils publics.
 */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  url: site.url,
  image: `${site.url}/portrait.webp`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cotonou",
    addressCountry: "BJ",
  },
  sameAs: site.profiles,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${display.variable} ${text.variable}`}>
      <body>
        <Suspense>
          <SiteHeader />
        </Suspense>
        {children}
        <ActionGoo />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
