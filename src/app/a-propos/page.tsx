import type { Metadata } from "next";

import { CertificateButton } from "@/components/about/certificate-button";
import { LiveTranscript } from "@/components/about/live-transcript";
import { ActionLink } from "@/components/action-link";
import { AsciiStage } from "@/components/ascii/ascii-stage";
import { PageTransition } from "@/components/page-transition";
import { about } from "@/content/about";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Maqsoud Tawaliou, ingénieur IA à Cotonou : parcours, compétitions et langues de travail.",
  // Adresse de référence : les variantes en « ?projet=… » y renvoient.
  alternates: { canonical: "/a-propos" },
};

export default function AboutPage() {
  return (
    <PageTransition menu="/a-propos">
      <main className="about">
        <div className="about-main">
          <h1 className="about-name">
            {about.name.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>

          {/* Le portrait, en trame de caractères. */}
          <AsciiStage
            className="about-art"
            src="/portrait.webp"
            cell={[5, 9]}
            levels={[0.11, 0.78]}
            gamma={0.62}
          />

          <div className="about-text">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <LiveTranscript text={about.transcript} />
            <ActionLink href="/contact">Me contacter</ActionLink>
          </div>
        </div>

        <aside className="about-side">
          <section>
            <h2>Parcours</h2>
            <ol className="about-list">
              {about.journey.map((step) => (
                <li key={step.title}>
                  <p className="about-dates">{step.dates}</p>
                  <div>
                    <h3>{step.title}</h3>
                    <p className="about-place">{step.place}</p>
                    {step.note && <p className="about-note">{step.note}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2>Compétitions</h2>
            <ul className="about-list">
              {about.contests.map((contest) => (
                <li key={contest.name}>
                  <p className="about-dates">{contest.rank}</p>
                  <div>
                    <h3>{contest.name}</h3>
                    {contest.note && <p className="about-note">{contest.note}</p>}
                  </div>
                  {contest.certificate && (
                    <CertificateButton certificate={contest.certificate} />
                  )}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </main>
    </PageTransition>
  );
}
