import { Globe, Monitor, Smartphone, type LucideIcon } from "lucide-react";

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  type: string;
  icon: LucideIcon;
  award?: string;
  /** Source repository. */
  github: string;
  /** Live demo / store link, rendered as a second button when present. */
  demo?: string;
  /** Tailwind gradient classes for the card header. */
  color: string;
}

export const projects: Project[] = [
  {
    name: "MSAware",
    description:
      "Application mobile pour les patients atteints de sclérose en plaques avec fonctionnalités IA pour le suivi et l'accompagnement.",
    technologies: ["Flutter", "AI/ML", "Firebase", "Python"],
    type: "Mobile",
    icon: Smartphone,
    award: "🏆 1er Prix ESPRIT 2025",
    github: "https://github.com/MEDyassKH3100",
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "NewsAPP",
    description:
      "Application mobile d'actualités en temps réel avec recherche par catégories, pays et mots-clés.",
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
    description:
      "Plateforme complète pour l'apprentissage du Coran avec streaming vidéo, chat en temps réel et géolocalisation.",
    technologies: ["Flutter", "NestJS", "Firebase", "Swagger"],
    type: "Mobile",
    icon: Smartphone,
    github: "https://github.com/MEDyassKH3100",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "PetConnect",
    description:
      "PWA pour la gestion des soins des animaux de compagnie avec authentification JWT et fonctionnalités offline.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "JWT", "Tailwind", "PWA"],
    type: "Web",
    icon: Globe,
    github: "https://github.com/MEDyassKH3100",
    color: "from-primary to-blue-500",
  },
  {
    name: "CarthaGreen",
    description:
      "Solution IoT pour l'hydroponie intelligente avec monitoring en temps réel et automatisation.",
    technologies: ["Flutter", "NestJS", "MongoDB", "IoT"],
    type: "Mobile + IoT",
    icon: Smartphone,
    github: "https://github.com/MEDyassKH3100",
    color: "from-green-400 to-teal-500",
  },
  {
    name: "SOTACIB Delivery Backend",
    description:
      "API backend pour l'application mobile de gestion de livraison de ciment de SOTACIB Tunisie.",
    technologies: ["NestJS", "TypeScript", "MongoDB", "JWT", "Swagger", "Docker"],
    type: "Backend",
    icon: Globe, // ou Monitor si tu préfères pour backend
    github: "https://github.com/MEDyassKH3100/hackathon",
    color: "from-indigo-500 to-purple-600",
  },
  {
    name: "Gami",
    description:
      "Plateforme gaming multi-plateforme (web et desktop) pour les passionnés de jeux vidéo.",
    technologies: ["React", "Electron", "Node.js", "WebSocket"],
    type: "Web + Desktop",
    icon: Monitor,
    github: "https://github.com/MEDyassKH3100",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Viby",
    description:
      "Application mobile de streaming musical avec interface moderne et fonctionnalités sociales.",
    technologies: ["Flutter", "NestJS", "MongoDB", "SwiftUi", "Kotlin"],
    type: "Mobile",
    icon: Smartphone,
    github: "https://github.com/MEDyassKH3100/VIBY-APP-mobile",
    color: "from-rose-500 to-red-500",
  },
  {
    name: "Rick & Morty Characters",
    description:
      "Application web de browsing des personnages de Rick & Morty.",
    technologies: ["Vue 3", "TypeScript", "Tailwind CSS", "REST API", "Vite"],
    type: "Web",
    icon: Globe,
    github: "https://github.com/MEDyassKH3100/Rick-and-Morty",
    color: "from-lime-500 to-green-600",
  },
  {
    name: "Airport Management",
    description:
      "Système de gestion aéroportuaire complet avec architecture orientée objet et Entity Framework.",
    technologies: [".NET Core", "C#", "Entity Framework", "SQL Server"],
    type: "Desktop",
    icon: Monitor,
    github: "https://github.com/MEDyassKH3100",
    color: "from-slate-500 to-zinc-600",
  },
  {
    name: "ChatBot Service Client - Backend",
    description:
      "Backend d'une plateforme de chatbot pour service client avec intégration IA Gemini. Architecture MVC scalable et persistance MongoDB.",
    technologies: ["Node.js", "Express", "MongoDB", "Gemini API", "JWT"],
    type: "Backend",
    icon: Globe,
    github: "https://github.com/MEDyassKH3100/ChatBot-Backend",
    color: "from-blue-600 to-indigo-700",
  },
  {
    name: "ChatBot Service Client - Frontend",
    description:
      "Application mobile compagnon Flutter pour interagir avec le chatbot IA. Interface intuitive avec chat en temps réel et gestion des conversations.",
    technologies: ["Flutter", "Dart", "Provider", "HTTP"],
    type: "Mobile",
    icon: Smartphone,
    github: "https://github.com/MEDyassKH3100/ChatBot_Front",
    color: "from-cyan-400 to-blue-500",
  },
];
