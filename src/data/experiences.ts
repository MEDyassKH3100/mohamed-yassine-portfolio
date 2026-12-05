export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    company: "Vision Age VFX",
    role: "Full-Stack Mobile Developer (Stage Ingénieur)",
    period: "Juillet 2025 - Octobre 2025",
    location: "Tunisie",
    description:
      "Développement de l'application mobile IQRAA - Plateforme complète pour l'apprentissage du Coran.",
    achievements: [
      "Architecture Flutter avec NestJS et Firebase",
      "Fonctionnalités : streaming vidéo, chat en temps réel, géolocalisation, gestion d'événements",
      "API REST documentée avec Swagger",
      "Système de contrôle d'accès basé sur les rôles (RBAC)",
    ],
    technologies: ["Flutter", "NestJS", "Firebase", "Swagger", "RBAC"],
  },
  {
    company: "ESPRIT",
    role: "Full-Stack Mobile Developer (Stage d'été)",
    period: "Juillet 2024 - Septembre 2024",
    location: "Ariana, Tunisie",
    description:
      "Développement d'une plateforme de chatbot pour le service client avec intégration IA.",
    achievements: [
      "Architecture MVC avec Node.js et Express",
      "Base de données MongoDB pour la persistance des données",
      "Application mobile compagnon en Flutter",
      "Intégration de l'API Gemini pour les réponses intelligentes",
    ],
    technologies: ["Node.js", "Express", "MongoDB", "Flutter", "Gemini API"],
  },
  {
    company: "ETC Tunisia",
    role: "Full-Stack Web Developer (Stage PFE)",
    period: "Février 2023 - Mai 2023",
    location: "Kairouan, Tunisie",
    description:
      "Conception et développement d'un chatbot intelligent pour l'assistance aux clients.",
    achievements: [
      "Développement backend avec Python, ChatterBot et Flask",
      "Interface utilisateur moderne avec React",
      "Intégration d'algorithmes de traitement du langage naturel",
      "Documentation technique complète",
    ],
    technologies: ["Python", "ChatterBot", "Flask", "React", "NLP"],
  },
];
