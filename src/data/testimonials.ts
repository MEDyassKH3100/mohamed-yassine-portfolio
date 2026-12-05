export interface Testimonial {
  name: string;
  role: string;
  content: string;
  /** Initials shown in the avatar bubble. */
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Khaled Guedria",
    role: "Encadrant Académique, ESPRIT",
    content:
      "L'équipe PixelMinds a présenté un projet remarquable avec MSAware, qui a remporté le 1er prix lors du Bal des Projets ESPRIT 2025. Leur solution innovante, centrée sur l'utilisateur et intégrant intelligemment l'IA, a particulièrement impressionné le jury par sa qualité technique et son impact potentiel.",
    avatar: "KG",
    rating: 5,
  },
  {
    name: "Walid Ben Henda",
    role: "CEO, Vision Age VFX",
    content:
      "Durant son stage d'ingénieur, Yassine a fait preuve d'une grande autonomie et d'excellentes compétences techniques. L'application IQRAA qu'il a développée est robuste, bien architecturée et répond parfaitement aux besoins.",
    avatar: "WH",
    rating: 5,
  },
  {
    name: "Mohamed Hosni",
    role: "Encadrant de Stage, ESPRIT",
    content:
      "Yassine a démontré une grande autonomie et de solides compétences full-stack mobile durant son stage. Son travail sur la plateforme de chatbot avec intégration Gemini API était rigoureux et de très bonne qualité.",
    avatar: "MH",
    rating: 5,
  },
  {
    name: "Khaoula Barhoumi",
    role: "Chef de Projet, ETC Tunisia",
    content:
      "Yassine possède une rare combinaison de compétences techniques et de soft skills. Sa capacité à comprendre les besoins métier et à les traduire en solutions fonctionnelles est remarquable.",
    avatar: "KB",
    rating: 5,
  },
  {
    name: "Anis Kalboussi",
    role: "Encadrant Académique, ISIGK",
    content:
      "Un étudiant brillant doté d'une grande capacité d'apprentissage et d'une excellente maîtrise technique. Yassine fait preuve d'autonomie, de rigueur et d'un véritable esprit analytique dans la réalisation de ses projets, tout en démontrant de solides compétences en travail d'équipe et en communication.",
    avatar: "AK",
    rating: 5,
  },
];
