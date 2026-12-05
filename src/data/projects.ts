import { Globe, Monitor, Smartphone, type LucideIcon } from "lucide-react";
import type { Localized } from "@/i18n/types";

export interface Project {
  name: string;
  description: Localized;
  technologies: string[];
  type: string;
  icon: LucideIcon;
  award?: Localized;
  /** Source repository. Omitted for private (company) code. */
  github?: string;
  /** Live demo / store link, rendered as a second button when present. */
  demo?: string;
  /** Tailwind gradient classes for the card header. */
  color: string;
}

export const projects: Project[] = [
  {
    name: "DAFIA Mobile",
    description: {
      fr: "Application fintech Android et iOS développée chez ScaliaDev : transactions, budgets, épargne, authentification Keycloak et notifications push.",
      en: "Android and iOS fintech app built at ScaliaDev: transactions, budgets, savings, Keycloak authentication and push notifications.",
    },
    technologies: ["Angular", "Ionic", "Capacitor", "Firebase", "CI/CD GitHub Actions"],
    type: "Mobile · Fintech",
    icon: Smartphone,
    // Company project: source code is private, so no GitHub link.
    color: "from-emerald-500 to-sky-600",
  },
  {
    name: "MSAware",
    description: {
      fr: "Application mobile qui aide les patients atteints de sclérose en plaques à anticiper leurs rechutes et à gérer leurs données de santé grâce à l'IA.",
      en: "Mobile app that helps multiple sclerosis (MS) patients predict relapses and manage their health data with AI features.",
    },
    technologies: ["Flutter", "Python", "NestJS", "MongoDB", "AI/ML"],
    type: "Mobile",
    icon: Smartphone,
    award: { fr: "🏆 1er Prix ESPRIT 2025", en: "🏆 1st Prize ESPRIT 2025" },
    github: "https://github.com/MEDyassKH3100",
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "NewsAPP",
    description: {
      fr: "Application mobile d'actualités en temps réel avec recherche par catégories, pays et mots-clés.",
      en: "Real-time news mobile app with search by category, country and keyword.",
    },
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM/MVI",
      "Paging 3",
      "Room",
      "Dagger Hilt",
      "Retrofit",
    ],
    type: "Mobile",
    icon: Smartphone,
    github: "https://github.com/MEDyassKH3100/NewsAPP",
    color: "from-cyan-500 to-blue-600",
  },
  {
    name: "IQRAA",
    description: {
      fr: "Plateforme de récitation du Coran : fil vidéo, profils de récitants, chat, dons et réservation d'événements.",
      en: "Quran recitation platform: video feed, reciter profiles, chat, donations and event booking.",
    },
    technologies: ["Flutter", "NestJS", "Firebase", "FCM", "Swagger"],
    type: "Mobile",
    icon: Smartphone,
    github: "https://github.com/MEDyassKH3100",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "PetConnect",
    description: {
      fr: "Application web de soins pour animaux : suivi de santé, rappels de vaccination, adoption assistée par IA et mode hors ligne.",
      en: "Pet care web app with health tracking, vaccination reminders, AI-powered adoption matching and offline mode.",
    },
    technologies: ["Next.js", "TypeScript", "MongoDB", "JWT", "Tailwind", "PWA"],
    type: "Web",
    icon: Globe,
    github: "https://github.com/MEDyassKH3100",
    color: "from-primary to-blue-500",
  },
  {
    name: "CarthaGreen",
    description: {
      fr: "Application mobile pour l'hydroponie intelligente : capteurs en temps réel, contrôle à distance et visualisation des données.",
      en: "Mobile app for smart hydroponic systems with real-time sensor monitoring, remote device control and data visualization.",
    },
    technologies: ["Flutter", "NestJS", "MongoDB", "JWT", "MQTT", "IoT"],
    type: "Mobile + IoT",
    icon: Smartphone,
    github: "https://github.com/MEDyassKH3100",
    color: "from-green-400 to-teal-500",
  },
  {
    name: "SOTACIB Delivery Backend",
    description: {
      fr: "API backend pour l'application mobile de gestion de livraison de ciment de SOTACIB Tunisie.",
      en: "Back-end API for SOTACIB Tunisia's cement delivery management mobile app.",
    },
    technologies: ["NestJS", "TypeScript", "MongoDB", "JWT", "Swagger", "Docker"],
    type: "Backend",
    icon: Globe,
    github: "https://github.com/MEDyassKH3100/hackathon",
    color: "from-indigo-500 to-purple-600",
  },
  {
    name: "Gami",
    description: {
      fr: "Plateforme gaming multi-plateforme (web et desktop) pour les passionnés de jeux vidéo.",
      en: "Cross-platform gaming platform (web and desktop) for video game enthusiasts.",
    },
    technologies: ["React", "Electron", "Node.js", "WebSocket"],
    type: "Web + Desktop",
    icon: Monitor,
    github: "https://github.com/MEDyassKH3100",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Viby",
    description: {
      fr: "Application mobile de streaming musical avec interface moderne et fonctionnalités sociales.",
      en: "Music streaming mobile app with a modern interface and social features.",
    },
    technologies: ["Flutter", "NestJS", "MongoDB", "SwiftUi", "Kotlin"],
    type: "Mobile",
    icon: Smartphone,
    github: "https://github.com/MEDyassKH3100/VIBY-APP-mobile",
    color: "from-rose-500 to-red-500",
  },
  {
    name: "Rick & Morty Characters",
    description: {
      fr: "Application web de browsing des personnages de Rick & Morty.",
      en: "Web app for browsing Rick & Morty characters.",
    },
    technologies: ["Vue 3", "TypeScript", "Tailwind CSS", "REST API", "Vite"],
    type: "Web",
    icon: Globe,
    github: "https://github.com/MEDyassKH3100/Rick-and-Morty",
    color: "from-lime-500 to-green-600",
  },
  {
    name: "Airport Management",
    description: {
      fr: "Application multicouche utilisant les stratégies d'héritage EF Core (TPH/TPT), l'API Fluent et le lazy loading.",
      en: "Multi-layer application using EF Core inheritance strategies (TPH/TPT), Fluent API and lazy loading.",
    },
    technologies: [".NET 8", "C#", "Entity Framework Core", "LINQ", "SQL Server"],
    type: "Desktop",
    icon: Monitor,
    github: "https://github.com/MEDyassKH3100",
    color: "from-slate-500 to-zinc-600",
  },
  {
    name: "ChatBot Service Client - Backend",
    description: {
      fr: "Backend d'une plateforme de chatbot pour service client avec intégration IA Gemini. Architecture MVC scalable et persistance MongoDB.",
      en: "Back end of a customer service chatbot platform with Gemini AI integration. Scalable MVC architecture and MongoDB persistence.",
    },
    technologies: ["Node.js", "Express", "MongoDB", "Gemini API", "JWT"],
    type: "Backend",
    icon: Globe,
    github: "https://github.com/MEDyassKH3100/ChatBot-Backend",
    color: "from-blue-600 to-indigo-700",
  },
  {
    name: "ChatBot Service Client - Frontend",
    description: {
      fr: "Application mobile compagnon Flutter pour interagir avec le chatbot IA. Interface intuitive avec chat en temps réel et gestion des conversations.",
      en: "Flutter companion app to chat with the AI assistant, with real-time messaging and conversation management.",
    },
    technologies: ["Flutter", "Dart", "Provider", "HTTP"],
    type: "Mobile",
    icon: Smartphone,
    github: "https://github.com/MEDyassKH3100/ChatBot_Front",
    color: "from-cyan-400 to-blue-500",
  },
];
