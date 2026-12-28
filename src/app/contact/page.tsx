import {
  ArrowUpRight01Icon,
  Linkedin01Icon,
  Location01Icon,
  Mail01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Metadata } from "next";

import { ActionLink } from "@/components/action-link";
import { StarfieldStage } from "@/components/sky/starfield-stage";
import { PageTransition } from "@/components/page-transition";
import { contact } from "@/content/contact";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter Maqsoud Tawaliou, ingénieur IA à Cotonou : e-mail, LinkedIn, GitHub, Hugging Face.",
  // Adresse de référence : les variantes en « ?projet=… » y renvoient.
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageTransition menu="/contact">
      <main className="contact">
        <StarfieldStage />

        <div className="contact-main">
          <p className="contact-intro">{contact.intro}</p>
          <h1 className="contact-headline">
            {contact.headline.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="contact-text">{contact.text}</p>
          <div className="contact-actions">
            <ActionLink href={`mailto:${contact.email}`} external icon={Mail01Icon}>
              Envoyer un e-mail
            </ActionLink>
            <ActionLink href={contact.linkedin.href} external icon={Linkedin01Icon}>
              {contact.linkedin.label}
            </ActionLink>
            <p className="contact-place">
              <HugeiconsIcon icon={Location01Icon} size={18} aria-hidden />
              {site.location}
            </p>
          </div>
        </div>

        <aside className="contact-side">
          <h2>Me trouver ailleurs</h2>
          <ul>
            {contact.links.map((link) => (
              <li key={link.name}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  <span className="contact-link-name">{link.name}</span>
                  <span className="contact-link-handle">{link.handle}</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={22}
                    strokeWidth={1.6}
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </PageTransition>
  );
}
