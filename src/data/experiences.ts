import type { Localized } from "@/i18n/types";

export interface Experience {
  company: string;
  role: Localized;
  period: Localized;
  location: Localized;
  description: Localized;
  achievements: Localized[];
  technologies: string[];
}

/** Most recent first — mirrors the "Professional Experience" section of the CV. */
export const experiences: Experience[] = [
  {
    company: "ScaliaDev",
    role: { fr: "Développeur Mobile (Stage)", en: "Mobile Developer Intern" },
    period: { fr: "Février 2026 - Août 2026", en: "Feb 2026 - Aug 2026" },
    location: { fr: "Tunis, Tunisie", en: "Tunis, Tunisia" },
    description: {
      fr: "Développement de DAFIA Mobile, une application fintech multiplateforme pour Android et iOS.",
      en: "Developed DAFIA Mobile, a cross-platform fintech app for Android and iOS.",
    },
    achievements: [
      {
        fr: "Transactions, budgets, épargne, onboarding et paramètres, multilingues avec ngx-translate (i18n)",
        en: "Transactions, budgets, savings, onboarding and settings, multilingual with ngx-translate (i18n)",
      },
      {
        fr: "Authentification Keycloak (OIDC) et intégration des API back-end",
        en: "Keycloak (OIDC) authentication and back-end API integration",
      },
      {
        fr: "Notifications push Firebase, saisie vocale et parcours chatbot",
        en: "Firebase push notifications, voice input and a chatbot flow",
      },
      {
        fr: "CI/CD avec GitHub Actions et distribution bêta via Firebase App Distribution et Fastlane",
        en: "CI/CD with GitHub Actions and beta distribution through Firebase App Distribution and Fastlane",
      },
    ],
    technologies: ["Angular", "Ionic", "Capacitor", "Keycloak", "Firebase", "GitHub Actions", "Fastlane"],
  },
  {
    company: "Vision Age VFX",
    role: { fr: "Développeur Full Stack Mobile (Stage)", en: "Full Stack Mobile Developer Intern" },
    period: { fr: "Juillet 2025 - Octobre 2025", en: "Jul 2025 - Oct 2025" },
    location: { fr: "Sousse, Tunisie", en: "Sousse, Tunisia" },
    description: {
      fr: "Développement d'IQRAA, une plateforme de récitation du Coran : application Flutter et back-end NestJS.",
      en: "Built IQRAA, a Quran recitation platform: Flutter app with a NestJS back end.",
    },
    achievements: [
      {
        fr: "Back-end NestJS avec Firebase Auth, Firestore, Storage et FCM",
        en: "NestJS back end using Firebase Auth, Firestore, Storage and FCM",
      },
      {
        fr: "Fil de courtes vidéos, profils de récitants, chat, dons et recherche sur carte",
        en: "Short-video feed, reciter profiles, chat, donations and map search",
      },
      {
        fr: "Réservation d'événements (public et VIP) et réclamations utilisateurs",
        en: "Event booking (public and VIP) and user claims",
      },
      {
        fr: "API REST documentée avec Swagger, sécurisée par des guards RBAC, validation DTO stricte et logs structurés",
        en: "REST API documented with Swagger, secured with RBAC guards, strict DTO validation and structured logging",
      },
    ],
    technologies: ["Flutter", "NestJS", "Firebase", "Firestore", "FCM", "Swagger", "RBAC"],
  },
  {
    company: "ESPRIT",
    role: { fr: "Développeur Full Stack Mobile (Stage)", en: "Full Stack Mobile Developer Intern" },
    period: { fr: "Juillet 2024 - Septembre 2024", en: "Jul 2024 - Sep 2024" },
    location: { fr: "Tunis, Tunisie", en: "Tunis, Tunisia" },
    description: {
      fr: "Développement d'une plateforme de chatbot pour le service client avec intégration IA.",
      en: "Built a customer service chatbot platform with AI integration.",
    },
    achievements: [
      {
        fr: "Back-end MVC avec Node.js, Express.js et MongoDB",
        en: "MVC back end with Node.js, Express.js and MongoDB",
      },
      {
        fr: "Front-end Flutter et intégration de l'API Gemini pour les fonctionnalités IA",
        en: "Flutter front end and Gemini API integration for AI-powered features",
      },
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "Flutter", "Gemini API"],
  },
  {
    company: "ETC Tunisia",
    role: { fr: "Développeur Full Stack Web (Stage)", en: "Full Stack Web Developer Intern" },
    period: { fr: "Février 2023 - Mai 2023", en: "Feb 2023 - May 2023" },
    location: { fr: "Kairouan, Tunisie", en: "Kairouan, Tunisia" },
    description: {
      fr: "Conception et développement d'un chatbot de service client.",
      en: "Designed and developed a customer service chatbot.",
    },
    achievements: [
      {
        fr: "Chatbot en Python (ChatterBot) avec un back-end Flask et SQLite, conçu en UML",
        en: "Python chatbot (ChatterBot) with a Flask and SQLite back end, designed with UML",
      },
      {
        fr: "Front-end en React, HTML et CSS",
        en: "Front end built with React, HTML and CSS",
      },
    ],
    technologies: ["Python", "ChatterBot", "Flask", "SQLite", "React", "UML"],
  },
];
