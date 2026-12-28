/**
 * Contenu de la page Contact.
 * Les adresses des réseaux viennent du profil LinkedIn et des liens des
 * projets ; l'adresse e-mail a été fournie directement.
 */

export const contact = {
  intro: "Un projet d'IA commence souvent par une question.",
  /** Le titre, sur deux lignes. */
  headline: ["Parlons de votre", "projet d'IA."] as const,
  text: "Agent, RAG ou reconnaissance vocale : dites-moi ce que vous construisez, où vous en êtes et ce qui vous bloque.",

  /** Adresse e-mail publiée sur la page. */
  email: "maqsoudt9@gmail.com",

  /** Second moyen de contact, en bouton à côté de l'e-mail. */
  linkedin: {
    label: "M'écrire sur LinkedIn",
    href: "https://www.linkedin.com/in/maqsoudtawaliou/",
  },

  /** Où me trouver ailleurs. */
  links: [
    {
      name: "LinkedIn",
      handle: "maqsoudtawaliou",
      href: "https://www.linkedin.com/in/maqsoudtawaliou/",
    },
    {
      name: "GitHub",
      handle: "Okpeyemi",
      href: "https://github.com/Okpeyemi",
    },
    {
      name: "Hugging Face",
      handle: "Okpeyemi",
      href: "https://huggingface.co/Okpeyemi",
    },
    {
      name: "Cohezi",
      handle: "cohezi.io",
      href: "https://www.cohezi.io/",
    },
  ],
} as const;
