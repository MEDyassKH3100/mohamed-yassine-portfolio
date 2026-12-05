import { Code, Database, Smartphone, Server, Wrench, type LucideIcon } from "lucide-react";
import type { Localized } from "@/i18n/types";

export interface Education {
  school: string;
  degree: Localized;
  period: string;
  location: Localized;
}

export interface SkillCategory {
  title: Localized;
  icon: LucideIcon;
  skills: string[];
}

export interface SpokenLanguage {
  name: Localized;
  level: Localized;
  percentage: number;
}

export interface LeadershipRole {
  organization: string;
  role: Localized;
  period: string;
  description: Localized;
}

export const education: Education[] = [
  {
    school: "ESPRIT",
    degree: {
      fr: "Diplôme d'ingénieur en génie informatique",
      en: "Engineering Degree in Computer Engineering",
    },
    period: "2023 - 2026",
    location: { fr: "Tunis, Tunisie", en: "Tunis, Tunisia" },
  },
  {
    school: "ISIGK",
    degree: {
      fr: "Licence en sciences de l'informatique",
      en: "Bachelor's Degree in Computer Science",
    },
    period: "2020 - 2023",
    location: { fr: "Kairouan, Tunisie", en: "Kairouan, Tunisia" },
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: { fr: "Langages", en: "Languages" },
    icon: Code,
    skills: ["Java", "JavaScript", "TypeScript", "Python", "Dart", "Kotlin", "Swift", "C#", "C/C++"],
  },
  {
    title: { fr: "Front-end & Mobile", en: "Front-End & Mobile" },
    icon: Smartphone,
    skills: [
      "React",
      "Next.js",
      "Angular",
      "Ionic",
      "Capacitor",
      "Flutter",
      "Jetpack Compose",
      "SwiftUI",
      "Tailwind CSS",
    ],
  },
  {
    title: { fr: "Back-end & Sécurité", en: "Back-End & Security" },
    icon: Server,
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Spring Boot",
      ".NET Core",
      "Flask",
      "Keycloak (OIDC)",
      "Firebase Auth",
      "JWT",
      "RBAC",
    ],
  },
  {
    title: { fr: "Bases de données", en: "Databases" },
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "SQLite", "MongoDB", "Firestore", "SQL Server"],
  },
  {
    title: { fr: "DevOps & Outils", en: "DevOps & Tools" },
    icon: Wrench,
    skills: [
      "Git",
      "GitHub Actions",
      "Docker",
      "Fastlane",
      "Firebase App Distribution",
      "Swagger",
      "REST APIs",
      "MVC",
      "MVVM",
    ],
  },
];

export const spokenLanguages: SpokenLanguage[] = [
  { name: { fr: "Arabe", en: "Arabic" }, level: { fr: "Langue maternelle", en: "Native" }, percentage: 100 },
  { name: { fr: "Anglais", en: "English" }, level: { fr: "Courant", en: "Fluent" }, percentage: 90 },
  { name: { fr: "Français", en: "French" }, level: { fr: "Courant", en: "Fluent" }, percentage: 90 },
];

export const leadership: LeadershipRole[] = [
  {
    organization: "Tunivisions Club",
    role: {
      fr: "Président (auparavant Vice-Président Finances)",
      en: "President (previously Vice President of Finance)",
    },
    period: "2018 - 2023",
    description: {
      fr: "Pilotage de la levée de fonds, de la stratégie financière, du recrutement, des programmes de formation et des actions de proximité pour développer l'impact du club sur le campus.",
      en: "Led fundraising, financial strategy, recruitment and training programs, and community outreach to grow the club's campus impact.",
    },
  },
];
