/**
 * Les projets, dans l'ordre où ils défilent sur la page Projets.
 * Les faits et les chiffres viennent du profil LinkedIn ; les accroches et
 * les formulations sont à relire.
 */

export type Project = {
  /** Adresse de la fiche : /projets/<slug>. */
  slug: string;
  name: string;
  year: string;
  /** Domaine, affiché en haut à droite de la carte. */
  kind: string;
  /** Ce qu'est le projet, en une ligne : écrit sous son nom sur la carte. */
  tagline: string;
  /** Le résultat ou la technique, sur la ligne du bas de la carte. */
  proof: string;
  tags: string[];
  summary: string;

  // --- Fiche détaillée ---
  /** Cadre du projet : rôle, lieu, dates. */
  context: string;
  /** Phrase d'accroche de la fiche. */
  hook: string;
  /** Volets dépliants, dans l'ordre. Le premier est ouvert à l'arrivée. */
  sections: { title: string; body: string }[];
  /** Chiffres clés, s'il y en a. */
  figures: { value: string; label: string }[];
  /** Liens vers le code, le modèle, l'article ou le site. */
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "ai-agent-security",
    name: "AI Agent Security",
    year: "2026",
    kind: "Sécurité des agents",
    tagline: "Attaquer des agents IA pour apprendre à les défendre",
    proof: "140ᵉ sur 4 186, médaille d'argent Kaggle",
    tags: ["Agents LLM", "Sécurité", "Kaggle"],
    summary:
      "Un moteur d'attaques pour la compétition Kaggle sur la sécurité des agents IA : trouver des failles reproductibles, en plusieurs étapes, chez des agents LLM qui utilisent des outils. Du 1 267ᵉ rang public au 140ᵉ rang final.",
    context: "Compétition Kaggle, juillet à septembre 2026",
    hook: "Un bon score public ne prouve pas qu'une attaque tient.",
    sections: [
      {
        title: "Le problème",
        body: "La compétition demandait de trouver des failles reproductibles, en plusieurs étapes, chez des agents LLM qui utilisent des outils, à l'intérieur d'un bac à sable fermé. Le classement public ne disait pas quelles attaques tiendraient sur le classement final, resté caché.",
      },
      {
        title: "L'approche",
        body: "J'ai pris le classement caché pour vraie cible. J'ai construit, hors ligne, un jeu de garde-fous stricts pour prédire quelles attaques s'y transféreraient, plutôt que d'optimiser le score visible.",
      },
      {
        title: "Le résultat",
        body: "La prédiction s'est vérifiée : toutes les soumissions d'exfiltration ont marqué zéro au classement final, alors que l'attaque dite du « confused deputy » a gardé 100 % de son score. Du 1 267ᵉ rang public au 140ᵉ rang final sur 4 186, soit une médaille d'argent. Le tout est livré avec 75 tests unitaires, des figures reproductibles et un article qui donne des recommandations de défense.",
      },
    ],
    figures: [
      { value: "140ᵉ", label: "sur 4 186 équipes au classement final" },
      { value: "100 %", label: "du score conservé par l'attaque retenue" },
      { value: "75", label: "tests unitaires" },
    ],
    links: [
      {
        label: "Code",
        href: "https://github.com/Okpeyemi/ai-agent-security-attacks",
      },
      {
        label: "Article",
        href: "https://www.kaggle.com/competitions/ai-agent-security-multi-step-tool-attacks/writeups/public-score-is-not-security-the-confused-deputy",
      },
    ],
  },
  {
    slug: "baobab-asr",
    name: "Baobab ASR",
    year: "2026",
    kind: "Reconnaissance vocale",
    tagline: "Reconnaissance vocale pour six langues d'Afrique de l'Est",
    proof: "6ᵉ sur 26 au hackathon AfriVoices",
    tags: ["ASR", "w2v-BERT 2.0", "Hors ligne", "Kaggle"],
    summary:
      "Un seul modèle de reconnaissance vocale pour le swahili, le kikuyu, le dholuo, le kalenjin, le maasaï et le somali, conçu pour tourner hors ligne sur un simple processeur. Taux d'erreur ramené de 0,566 à 0,395. Co-écrit avec Carole Zountangni.",
    context:
      "Hackathon AfriVoices East Africa ASR, juin à juillet 2026. Co-écrit avec Carole Zountangni.",
    hook: "Un seul modèle pour six langues, sans connexion.",
    sections: [
      {
        title: "Le problème",
        body: "Reconnaître la parole en swahili, kikuyu, dholuo, kalenjin, maasaï et somali avec un seul modèle, sous de vraies contraintes de terrain : pas de connexion et pas de carte graphique.",
      },
      {
        title: "L'approche",
        body: "Un modèle w2v-BERT 2.0 de 606 millions de paramètres, un décodage CTC par caractères, et un modèle de langue KenLM à 5-grammes par langue. Environ 750 Go d'audio ont été lus en flux, par tranches, pour entraîner sur une seule carte A100.",
      },
      {
        title: "Le résultat",
        body: "Le modèle tourne hors ligne sur processeur : 1,8 Go de mémoire au maximum, et un facteur temps réel de 0,75 sur 4 cœurs. Le taux d'erreur moyen passe de 0,566 à 0,395. 6ᵉ sur 26, publié sous licence Apache 2.0.",
      },
    ],
    figures: [
      { value: "6", label: "langues d'Afrique de l'Est" },
      { value: "0,395", label: "de taux d'erreur moyen, contre 0,566 au départ" },
      { value: "1,8 Go", label: "de mémoire, sur simple processeur" },
    ],
    links: [
      {
        label: "Modèle",
        href: "https://huggingface.co/Okpeyemi/afrivoices-asr-baobab",
      },
      {
        label: "Code",
        href: "https://github.com/Okpeyemi/afrivoices-asr-model",
      },
    ],
  },
  {
    slug: "cohezi",
    name: "Cohezi",
    year: "2026",
    kind: "Média",
    tagline: "Un média francophone sur l'intelligence artificielle",
    proof: "Trois numéros par semaine, sur cohezi.io",
    tags: ["Média", "LLM", "Veille automatisée"],
    summary:
      "Un média francophone sur l'intelligence artificielle, que j'ai fondé et que je dirige. Une chaîne de veille automatisée repère les sujets, revérifie chaque source au moment d'écrire et cite une à quatre sources par article.",
    context: "Fondateur et rédacteur en chef, depuis août 2026",
    hook: "L'actualité de l'IA en français, sources vérifiées.",
    sections: [
      {
        title: "Ce que c'est",
        body: "Un média francophone sur l'intelligence artificielle. Trois numéros par semaine, sur quatre rubriques : produits et technologies, entreprises et financements, société, analyses de fond. Diffusé sur le site, par lettre d'information et sur les réseaux.",
      },
      {
        title: "Comment ça marche",
        body: "Une chaîne de veille automatisée repère les sujets, revérifie chaque source au moment d'écrire et cite une à quatre sources par article.",
      },
      {
        title: "Les règles",
        body: "Aucune phrase copiée. Une projection n'est jamais présentée comme une mesure. Quand deux sources se contredisent, les deux sont rapportées côte à côte.",
      },
    ],
    figures: [
      { value: "3", label: "numéros par semaine" },
      { value: "4", label: "rubriques" },
      { value: "200+", label: "abonnés sur LinkedIn" },
    ],
    links: [{ label: "Site", href: "https://cohezi.io" }],
  },
  {
    slug: "seme-city-open-park",
    name: "Sèmè City Open Park",
    year: "2024–2025",
    kind: "Gestion des visiteurs",
    tagline: "L'enregistrement des visiteurs d'un campus d'innovation",
    proof: "2 250 usagers, entrée en 15 secondes",
    tags: ["En production", "Maintenance", "Hackathon gagné"],
    summary:
      "Le système d'enregistrement des visiteurs de Sèmè City Open Park. Après la victoire de notre équipe au hackathon, je l'ai maintenu en production pendant un an : plus de 2 250 usagers inscrits, et une entrée enregistrée en 15 secondes en moyenne.",
    context: "Ingénieur logiciel indépendant, novembre 2024 à novembre 2025",
    hook: "Du hackathon à un an de production.",
    sections: [
      {
        title: "Le contexte",
        body: "Notre équipe a gagné le hackathon. J'ai ensuite maintenu en production, pendant un an, le système qui enregistre les entrées et les sorties des visiteurs de Sèmè City Open Park.",
      },
      {
        title: "Le travail",
        body: "Maintenance corrective et évolutive, suivi de l'interopérabilité, nouvelles fonctionnalités, et un point régulier sur les besoins avec les équipes de Sèmè City.",
      },
      {
        title: "Le résultat",
        body: "Plus de 2 250 usagers inscrits, et une entrée enregistrée en 15 secondes en moyenne.",
      },
    ],
    figures: [
      { value: "2 250", label: "usagers inscrits" },
      { value: "15 s", label: "pour enregistrer une entrée, en moyenne" },
      { value: "1 an", label: "en production" },
    ],
    links: [],
  },
  {
    slug: "negoce-ai",
    name: "Negoce AI",
    year: "2025",
    kind: "SaaS personnel",
    tagline: "Un assistant IA pour préparer une négociation commerciale",
    proof: "Projet personnel, Next.js et Supabase",
    tags: ["Next.js", "Supabase", "IA"],
    summary:
      "Un assistant IA qui aide à préparer et à mener une négociation commerciale. Projet personnel : interface en Next.js, données sur Supabase.",
    context: "Projet personnel, mai 2025",
    hook: "Arriver préparé à une négociation.",
    sections: [
      {
        title: "Ce que c'est",
        body: "Un assistant IA qui aide à préparer une négociation commerciale, puis à la mener.",
      },
      {
        title: "La technique",
        body: "Interface en Next.js, données sur Supabase, gestion de contenu dynamique et architecture logicielle.",
      },
    ],
    figures: [],
    links: [],
  },
  {
    slug: "trinity",
    name: "Trinity",
    year: "2023–2024",
    kind: "E-commerce",
    tagline: "Une boutique en ligne, du site à l'application mobile",
    proof: "NestJS, Next.js, React Native",
    tags: ["NestJS", "Next.js", "React Native", "Tailwind CSS"],
    summary:
      "Une plateforme e-commerce, du site à l'application mobile. Planification complète sur Azure DevOps (backlog, charge, coûts, rôles), architecture REST et interface dessinée dans Figma.",
    context: "Novembre 2023 à mars 2024",
    hook: "Une boutique, du site au téléphone.",
    sections: [
      {
        title: "Ce que c'est",
        body: "Une plateforme e-commerce, avec un site et une application mobile.",
      },
      {
        title: "L'organisation",
        body: "Planification complète du projet sur Azure DevOps : backlog, charge de travail, coûts et rôles de chacun.",
      },
      {
        title: "La technique",
        body: "NestJS, Next.js, React Native et Tailwind CSS, sur une architecture REST. Interface dessinée dans Figma.",
      },
    ],
    figures: [],
    links: [],
  },
  {
    slug: "time-manager",
    name: "Time Manager",
    year: "2024",
    kind: "Suivi du temps",
    tagline: "Une application pour suivre son temps de travail",
    proof: "Elixir, Vue.js, Docker",
    tags: ["Elixir", "Vue.js", "Docker", "Figma"],
    summary:
      "Une application de suivi du temps de travail, construite avec Elixir, Vue.js et Docker, avec une interface dessinée dans Figma.",
    context: "Octobre 2024",
    hook: "Savoir où passe le temps.",
    sections: [
      {
        title: "Ce que c'est",
        body: "Une application de suivi du temps de travail.",
      },
      {
        title: "La technique",
        body: "Elixir, Vue.js et Docker. Interface dessinée dans Figma.",
      },
    ],
    figures: [],
    links: [],
  },
];
