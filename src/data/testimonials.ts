import type { Localized } from "@/i18n/types";

export interface Testimonial {
  name: string;
  role: Localized;
  content: Localized;
  /** Initials shown in the avatar bubble. */
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Youssef Damak",
    role: { fr: "Gérant, ScaliaDev", en: "Managing Director, ScaliaDev" },
    content: {
      fr: "Durant son stage chez ScaliaDev, Yassine a pris en charge le développement de DAFIA Mobile, notre application fintech Angular / Ionic / Capacitor. Il a livré des fonctionnalités clés (transactions, budgets, épargne), intégré l'authentification Keycloak et les notifications push Firebase, et mis en place notre pipeline CI/CD avec GitHub Actions. Autonome, rigoureux et force de proposition, il s'est parfaitement intégré à l'équipe.",
      en: "During his internship at ScaliaDev, Yassine took ownership of DAFIA Mobile, our Angular / Ionic / Capacitor fintech app. He delivered key features (transactions, budgets, savings), integrated Keycloak authentication and Firebase push notifications, and set up our CI/CD pipeline with GitHub Actions. Autonomous, rigorous and proactive, he fit perfectly into the team.",
    },
    avatar: "YD",
    rating: 5,
  },
  {
    name: "Khaled Guedria",
    role: { fr: "Encadrant Académique, ESPRIT", en: "Academic Supervisor, ESPRIT" },
    content: {
      fr: "L'équipe PixelMinds a présenté un projet remarquable avec MSAware, qui a remporté le 1er prix lors du Bal des Projets ESPRIT 2025. Leur solution innovante, centrée sur l'utilisateur et intégrant intelligemment l'IA, a particulièrement impressionné le jury par sa qualité technique et son impact potentiel.",
      en: "The PixelMinds team presented a remarkable project with MSAware, which won First Prize at the ESPRIT 2025 Projects Ball. Their innovative, user-centred solution, with its smart use of AI, particularly impressed the jury with its technical quality and potential impact.",
    },
    avatar: "KG",
    rating: 5,
  },
  {
    name: "Walid Ben Henda",
    role: { fr: "CEO, Vision Age VFX", en: "CEO, Vision Age VFX" },
    content: {
      fr: "Durant son stage d'ingénieur, Yassine a fait preuve d'une grande autonomie et d'excellentes compétences techniques. L'application IQRAA qu'il a développée est robuste, bien architecturée et répond parfaitement aux besoins.",
      en: "During his engineering internship, Yassine showed great autonomy and excellent technical skills. The IQRAA app he built is robust, well architected and fully meets the requirements.",
    },
    avatar: "WH",
    rating: 5,
  },
  {
    name: "Mohamed Hosni",
    role: { fr: "Encadrant de Stage, ESPRIT", en: "Internship Supervisor, ESPRIT" },
    content: {
      fr: "Yassine a démontré une grande autonomie et de solides compétences full-stack mobile durant son stage. Son travail sur la plateforme de chatbot avec intégration Gemini API était rigoureux et de très bonne qualité.",
      en: "Yassine demonstrated great autonomy and strong full-stack mobile skills during his internship. His work on the chatbot platform with Gemini API integration was rigorous and of very high quality.",
    },
    avatar: "MH",
    rating: 5,
  },
  {
    name: "Khaoula Barhoumi",
    role: { fr: "Chef de Projet, ETC Tunisia", en: "Project Manager, ETC Tunisia" },
    content: {
      fr: "Yassine possède une rare combinaison de compétences techniques et de soft skills. Sa capacité à comprendre les besoins métier et à les traduire en solutions fonctionnelles est remarquable.",
      en: "Yassine has a rare combination of technical and soft skills. His ability to understand business needs and turn them into working solutions is remarkable.",
    },
    avatar: "KB",
    rating: 5,
  },
  {
    name: "Anis Kalboussi",
    role: { fr: "Encadrant Académique, ISIGK", en: "Academic Supervisor, ISIGK" },
    content: {
      fr: "Un étudiant brillant doté d'une grande capacité d'apprentissage et d'une excellente maîtrise technique. Yassine fait preuve d'autonomie, de rigueur et d'un véritable esprit analytique dans la réalisation de ses projets, tout en démontrant de solides compétences en travail d'équipe et en communication.",
      en: "A brilliant student with a great capacity to learn and excellent technical mastery. Yassine shows autonomy, rigour and a genuine analytical mind in his projects, along with strong teamwork and communication skills.",
    },
    avatar: "AK",
    rating: 5,
  },
];
