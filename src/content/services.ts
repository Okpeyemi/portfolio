/**
 * Les services, dans l'ordre des colonnes de la page Services.
 * Ils reprennent la liste « Ce que je peux faire pour vous » du profil
 * LinkedIn ; les formulations sont à relire.
 */

export type Service = {
  /** Titre court, couché le long de la colonne. */
  title: string;
  /** La promesse, en grand sur la carte. */
  headline: string;
  detail: string;
  tags: string[];
  /** Un projet du site qui sert de preuve. */
  proof: { text: string; href: string };
};

export const services: Service[] = [
  {
    title: "Agents LLM et RAG",
    headline: "Concevoir et déployer des agents LLM et des systèmes RAG.",
    detail:
      "Avec une évaluation et des garde-fous, pour qu'ils tiennent une fois sortis de l'atelier.",
    tags: ["Agents LLM", "RAG", "Évaluation", "Garde-fous"],
    proof: {
      text: "Cohezi : une chaîne de veille automatisée, qui revérifie chaque source.",
      href: "/projets/cohezi",
    },
  },
  {
    title: "Sécurité des agents IA",
    headline: "Tester et renforcer la sécurité de vos agents IA.",
    detail:
      "Injection de prompt, confused deputy, exfiltration : je cherche les failles avant qu'on ne les exploite.",
    tags: ["Injection de prompt", "Confused deputy", "Exfiltration"],
    proof: {
      text: "AI Agent Security : 140ᵉ sur 4\u202f186, médaille d'argent Kaggle.",
      href: "/projets/ai-agent-security",
    },
  },
  {
    title: "Reconnaissance vocale",
    headline: "Construire ou affiner des modèles de reconnaissance vocale.",
    detail:
      "Pour les langues peu dotées, avec des modèles qui tournent hors ligne, au plus près du terrain.",
    tags: ["ASR", "Langues peu dotées", "Hors ligne"],
    proof: {
      text: "Baobab ASR : six langues d'Afrique de l'Est, 6ᵉ sur 26.",
      href: "/projets/baobab-asr",
    },
  },
  {
    title: "Produits full-stack",
    headline: "Livrer un produit complet, de bout en bout.",
    detail:
      "De l'interface à la base de données, jusqu'à la mise en production et à la maintenance.",
    tags: ["Next.js", "NestJS", "Python", "PostgreSQL", "Docker"],
    proof: {
      text: "Sèmè City Open Park : 2\u202f250 usagers, un an en production.",
      href: "/projets/seme-city-open-park",
    },
  },
];
