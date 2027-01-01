import type { Localized } from "./projects";

export interface CapabilityGroup {
  index: string;
  title: Localized;
  items: string[];
}

export interface ExperienceItem {
  year: string;
  role: Localized;
  org: Localized;
  note?: Localized;
}

export const profile = {
  name: "Fabiola Raharimanana",
  firstName: "Fabiola",
  lastName: "Raharimanana",
  role: {
    en: "Junior Software Developer",
    fr: "Développeuse Junior",
  } as Localized,
  location: {
    en: "Building useful web & software experiences",
    fr: "Construire des expériences web & logicielles utiles",
  } as Localized,
  github: "https://github.com/lilsis01234",
  githubHandle: "lilsis01234",
  email: "fabiola.rahar@gmail.com",
  phone: "+33 7 83 82 55 31",
  linkedin: "https://www.linkedin.com/in/fabiola-raharimanana/",
  basedIn: "Paris, France",
  contactNote: {
    en: "Looking for a software development internship in France.",
    fr: "À la recherche d'un stage en développement logiciel en France.",
  } as Localized,
};

export const capabilities: CapabilityGroup[] = [
  {
    index: "01",
    title: { en: "Web Development", fr: "Développement web" },
    items: [
      "React.js",
      "JavaScript / TypeScript",
      "HTML / CSS",
      "Node.js / Express.js",
      "API REST",
      "WordPress / PrestaShop",
    ],
  },
  {
    index: "02",
    title: { en: "Software & Mobile", fr: "Logiciel & mobile" },
    items: [
      "Java (POO)",
      "Python",
      "Android (Java)",
      "PHP",
      "Algorithmique & structures de données",
      "UML / modélisation",
    ],
  },
  {
    index: "03",
    title: { en: "Data & Systems", fr: "Données & systèmes" },
    items: [
      "Bases de données SQL",
      "Modélisation MCD / migration",
      "Réseaux locaux & configuration",
      "Analyse de données (bases)",
      "Git & gestion de versions",
      "Documentation technique",
    ],
  },
  {
    index: "04",
    title: { en: "Ways of working", fr: "Façon de travailler" },
    items: [
      "Travail en équipe",
      "Revue de code",
      "Résolution de problèmes",
      "Apprentissage rapide",
      "Autonomie & rigueur",
      "Communication claire",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    year: "2024 — 2025",
    role: { en: "Web Developer", fr: "Développeuse web" },
    org: { en: "MARKETICA, Antananarivo", fr: "MARKETICA, Antananarivo" },
    note: {
      en: "Built a collaborator and training management platform with React.js and Express.js (REST API), created an order/returns tracking module on PrestaShop, modeled and migrated a seasonal rental database, and improved menu management, design and translations on production websites.",
      fr: "Développement d'une plateforme de gestion des collaborateurs et des formations avec React.js et Express.js (API REST), création d'un module de suivi des commandes et retours produits sur PrestaShop, modélisation et migration de la base de données d'un site de location saisonnière, puis amélioration du module de gestion de menus, du design et des traductions sur des sites en production.",
    },
  },
  {
    year: "2023 — 2024",
    role: { en: "Junior Web Developer", fr: "Développeuse web junior" },
    org: { en: "PROGRESSIO, Antananarivo", fr: "PROGRESSIO, Antananarivo" },
    note: {
      en: "Extended WordPress and PrestaShop module features, analyzed CMS architecture, fixed issues to improve user flows, and contributed to technical documentation and code reviews with a senior team.",
      fr: "Extension du catalogue de fonctionnalités de modules WordPress et PrestaShop, analyse d'architecture CMS, résolution d'anomalies pour améliorer les parcours utilisateurs, et contribution à la documentation technique ainsi qu'aux revues de code avec une équipe senior.",
    },
  },
];

export const heroStatement = {
  en: "Junior developer based in Paris, I turn real needs into clear web and software solutions, with curiosity, rigor, and a strong desire to learn within a team.",
  fr: "Développeuse junior basée à Paris, je transforme des besoins concrets en solutions web et logicielles claires, avec curiosité, rigueur et l'envie d'apprendre au sein d'une équipe.",
} as Localized;

export const aboutText = {
  en: "Fabiola is a junior developer currently studying Computer Science at CY Cergy Paris University. After hands-on web development experience in Madagascar, she now focuses on building reliable applications across web, software and mobile. Her work spans React/Express platforms, Java projects, databases and system fundamentals. She is looking for an internship in France where she can contribute to a product team, keep learning, and bring real energy to every project.",
  fr: "Fabiola est une développeuse junior en Licence Informatique à CY Cergy Paris Université. Après des expériences concrètes en développement web à Madagascar, elle conçoit aujourd'hui des applications fiables en web, logiciel et mobile. Son parcours couvre des plateformes React/Express, des projets Java, les bases de données et les fondamentaux systèmes. Elle recherche un stage en France pour contribuer à une équipe produit, continuer à progresser et apporter une vraie énergie à chaque projet.",
} as Localized;
