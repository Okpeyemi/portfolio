import { ActionLink } from "@/components/action-link";
import { PageTransition } from "@/components/page-transition";

export default function NotFound() {
  return (
    <PageTransition>
      <main className="placeholder">
        <h1>Cette page n&apos;existe pas.</h1>
        <p>L&apos;adresse est peut-être erronée, ou la page a été déplacée.</p>
        <ActionLink href="/">Revenir à l&apos;accueil</ActionLink>
      </main>
    </PageTransition>
  );
}
