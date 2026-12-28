/**
 * Contenu du site. Tout texte affiché vient d'ici : pour changer un mot,
 * une phrase ou un lien, c'est le seul fichier à modifier.
 */

export const site = {
  /**
   * Adresse publique du site, sans barre finale. Elle sert aux aperçus de
   * partage, au plan du site et aux adresses de référence des pages. Pour
   * la changer sans toucher au code, définir la variable
   * NEXT_PUBLIC_SITE_URL.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://maqsoudtawaliou.com",
  name: "Maqsoud Tawaliou",
  role: "Ingénieur IA",
  location: "Cotonou, Bénin",
  description:
    "Maqsoud Tawaliou, ingénieur IA à Cotonou : systèmes agentiques, LLM et reconnaissance vocale pour les langues africaines.",

  /** Le CV proposé au téléchargement. Le fichier est dans public/ ; sa
   *  source et la façon de le refaire sont dans le dossier cv/. */
  cv: "/cv-maqsoud-tawaliou.pdf",

  /** Mots-clés donnés aux moteurs de recherche. */
  keywords: [
    "Maqsoud Tawaliou",
    "ingénieur IA",
    "agents LLM",
    "systèmes agentiques",
    "RAG",
    "sécurité des agents IA",
    "reconnaissance vocale",
    "ASR",
    "langues africaines",
    "Cotonou",
    "Bénin",
  ],
  /** Profils publics, signalés aux moteurs de recherche comme étant les
   *  vôtres. */
  profiles: [
    "https://www.linkedin.com/in/maqsoudtawaliou/",
    "https://github.com/Okpeyemi",
    "https://huggingface.co/Okpeyemi",
  ],

  home: {
    /** Les deux mots géants, empilés au centre de l'écran. Le point après
     *  chacun montre que ce sont deux spécialités, pas une seule expression. */
    words: ["Agents.", "Voix."] as const,
    /** L'espace insécable après « qui » place la coupure après « d'IA ». */
    tagline:
      "Je construis des systèmes d'IA qui\u00a0fonctionnent en conditions réelles.",
    /** Titre lu par les lecteurs d'écran et les moteurs de recherche. */
    heading:
      "Maqsoud Tawaliou, ingénieur IA : agents LLM et reconnaissance vocale",
  },

  nav: [
    { label: "Accueil", href: "/" },
    { label: "Projets", href: "/projets" },
    { label: "À propos", href: "/a-propos" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
