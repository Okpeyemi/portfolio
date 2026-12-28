/**
 * Contenu de la page À propos. Les faits viennent de la section « Infos »
 * et du parcours du profil LinkedIn ; les formulations sont à relire.
 */

import type { Certificate } from "@/components/about/certificate-button";

type Contest = {
  rank: string;
  name: string;
  note: string;
  /** Certificat à afficher, quand il y en a un. */
  certificate?: Certificate;
};

const contests: Contest[] = [
  {
    rank: "140ᵉ sur 4\u202f186",
    name: "AI Agent Security, Kaggle",
    note: "Médaille d'argent",
    certificate: {
      src: "/certificats/kaggle-ai-agent-security.webp",
      width: 2000,
      height: 1233,
      alt: "Certificat Kaggle au nom de Maqsoud Tawaliou : 140ᵉ sur 4 186 équipes, médaille d'argent, compétition AI Agent Security – Multi-Step Tool Attacks, décerné le 2 septembre 2026.",
      caption: "Certificat Kaggle, AI Agent Security : médaille d'argent",
    },
  },
  {
    rank: "6ᵉ sur 26",
    name: "AfriVoices East Africa ASR, Kaggle",
    note: "Six langues, hors ligne",
  },
  {
    rank: "34ᵉ sur 239",
    name: "Google WAXAL ASR Challenge, Zindi",
    note: "Dans les 25 % de tête",
    certificate: {
      src: "/certificats/zindi-waxal-asr.png",
      width: 1104,
      height: 736,
      alt: "Certificat Zindi au nom de Maqsoud Tawaliou : 34ᵉ sur 239, dans les 25 % de tête, Google WAXAL ASR Challenge, daté du 9 août 2026.",
      caption: "Certificat Zindi, Google WAXAL ASR Challenge : 34ᵉ sur 239",
    },
  },
];

export const about = {
  /** Le nom, sur deux lignes. */
  name: ["Maqsoud", "Tawaliou"] as const,

  paragraphs: [
    "Bonjour, je suis Maqsoud, ingénieur IA à Cotonou. Je construis des systèmes d'IA qui fonctionnent en conditions réelles : des agents qui utilisent des outils, des applications LLM, et de la reconnaissance vocale pour les langues africaines peu dotées.",
    "Je suis aujourd'hui Agentic Engineer à l'ASIN, l'Agence des Systèmes d'Information et du Numérique du Bénin. J'ai aussi fondé Cohezi, un média francophone sur l'actualité de l'IA, dont la chaîne éditoriale est automatisée et vérifie ses sources.",
    "Je suis toujours partant pour échanger sur un projet ou une collaboration autour de l'IA.",
  ],

  /** La phrase qui s'écrit mot à mot, comme une transcription en direct. */
  transcript:
    "Cette phrase s'écrit comme le ferait un de mes modèles : mot après mot, à mesure qu'il écoute.",

  journey: [
    {
      dates: "Depuis août 2026",
      title: "Fondateur et rédacteur en chef",
      place: "Cohezi",
      note: "Un média francophone sur l'IA, trois numéros par semaine.",
    },
    {
      dates: "Depuis février 2026",
      title: "Agentic Engineer",
      place: "ASIN, Bénin",
      note: "Agents LLM et automatisations pour des projets du secteur public.",
    },
    {
      dates: "2024–2025",
      title: "Ingénieur logiciel indépendant",
      place: "Sèmè City Open Park",
      note: "Le système d'accueil des visiteurs, maintenu un an en production.",
    },
    {
      dates: "2023–2026",
      title: "Master IA & Big Data",
      place: "Epitech Bénin",
      note: "",
    },
    {
      dates: "2019–2022",
      title: "Licence professionnelle, Génie Télécom et TIC",
      place: "Université Catholique d'Afrique de l'Ouest",
      note: "",
    },
  ],

  contests,
} as const;
