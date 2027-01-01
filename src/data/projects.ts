export type PreviewMode = "iframe" | "image" | "github";
export type ProjectTier = "featured" | "selected" | "archive";
export type CategoryKey =
  | "web"
  | "mobile"
  | "fullstack"
  | "experimental"
  | "opensource";

export interface Localized {
  en: string;
  fr: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: Localized;
  category: Localized;
  categoryKey: CategoryKey;
  year: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewMode: PreviewMode;
  tier: ProjectTier;
  featured?: boolean;
  role?: Localized;
  highlights?: { en: string[]; fr: string[] };
  images?: string[];
}

export const projects: Project[] = [
  {
    id: "moba",
    slug: "moba-java",
    title: "M-O-B-A",
    description: {
      en: "A 2D multiplayer strategy game built in Java as a team software engineering project. The project combines game logic, object-oriented design, and collaborative development practices.",
      fr: "Un jeu de stratégie multijoueur en 2D développé en Java dans le cadre d'un projet de génie logiciel en équipe. Le projet combine logique de jeu, conception orientée objet et pratiques de développement collaboratif.",
    },
    category: { en: "Software — Game", fr: "Logiciel — Jeu" },
    categoryKey: "experimental",
    year: "2026",
    technologies: ["Java", "POO", "Git", "Travail d'équipe"],
    githubUrl: "https://github.com/lilsis01234/M-O-B-A",
    previewMode: "github",
    tier: "featured",
    featured: true,
    role: {
      en: "Developer (team project)",
      fr: "Développeuse (projet d'équipe)",
    },
    highlights: {
      en: [
        "Object-oriented architecture for game entities and mechanics",
        "Collaborative team project with version control",
        "Gameplay systems designed around strategy and player interactions",
        "Academic project ranked among the top projects of the year (see CV)",
      ],
      fr: [
        "Architecture orientée objet pour les entités et mécaniques de jeu",
        "Projet d'équipe collaboratif avec gestion de versions",
        "Systèmes de jeu pensés autour de la stratégie et des interactions",
        "Projet académique classé parmi les meilleurs projets de l'année (voir CV)",
      ],
    },
  },
  {
    id: "pedomon",
    slug: "pedomon",
    title: "Pedomon",
    description: {
      en: "An Android application that connects physical activity with a virtual companion. The app tracks steps and uses game-like progression to encourage healthy habits.",
      fr: "Une application Android qui relie l'activité physique à un compagnon virtuel. L'application suit les pas et utilise une progression ludique pour encourager de bonnes habitudes.",
    },
    category: { en: "Mobile — Android", fr: "Mobile — Android" },
    categoryKey: "mobile",
    year: "2026",
    technologies: ["Java", "Android", "Gradle", "SQLite/Room"],
    githubUrl: "https://github.com/lilsis01234/Pedomon",
    previewMode: "github",
    tier: "featured",
    featured: true,
    role: {
      en: "Android developer",
      fr: "Développeuse Android",
    },
    highlights: {
      en: [
        "Step tracking with a background service and device sensors",
        "Local persistence for pet state, wallet and activity history",
        "Structured Android architecture (activities, adapters, database, services)",
        "User-facing screens for history, shop and settings",
      ],
      fr: [
        "Suivi des pas avec service en arrière-plan et capteurs du téléphone",
        "Persistance locale pour l'état du compagnon, le portefeuille et l'historique",
        "Architecture Android structurée (activities, adapters, database, services)",
        "Écrans dédiés à l'historique, la boutique et les paramètres",
      ],
    },
  },
  {
    id: "dokotera",
    slug: "dokotera-oh",
    title: "Dokotera-oh",
    description: {
      en: "A web application designed to help connect doctors and patients, with features around accounts, appointments and communication.",
      fr: "Une application web conçue pour faciliter la mise en relation entre médecins et patients, avec des fonctionnalités de comptes, de rendez-vous et d'échanges.",
    },
    category: { en: "Web — Health", fr: "Web — Santé" },
    categoryKey: "fullstack",
    year: "2024",
    technologies: ["JavaScript", "Node.js", "React", "API REST"],
    githubUrl: "https://github.com/lilsis01234/Dokotera-oh",
    previewMode: "github",
    tier: "featured",
    featured: true,
    role: {
      en: "Full-stack developer (academic project)",
      fr: "Développeuse full-stack (projet académique)",
    },
    highlights: {
      en: [
        "Patient and doctor account flows",
        "Appointment management features",
        "Backend API with structured models and routes",
        "Built as a practical response to a real coordination need",
      ],
      fr: [
        "Parcours de comptes pour patients et médecins",
        "Fonctionnalités de gestion des rendez-vous",
        "API backend avec modèles et routes structurés",
        "Conçu comme une réponse concrète à un besoin de coordination",
      ],
    },
  },
  {
    id: "moba-web",
    slug: "moba-web-presentation",
    title: "MOBA — Site de présentation",
    description: {
      en: "A static website presenting a MOBA game concept: heroes, map, monsters and game systems, built as a team web project.",
      fr: "Un site web statique présentant un concept de jeu MOBA : héros, carte, monstres et systèmes de jeu, réalisé en équipe.",
    },
    category: { en: "Web — Static", fr: "Web — Statique" },
    categoryKey: "web",
    year: "2026",
    technologies: ["HTML", "CSS"],
    githubUrl: "https://github.com/lilsis01234/TD4-RAHARIMANANA-BOUKIRAT-ZEGHBIB",
    previewMode: "github",
    tier: "selected",
    role: {
      en: "Front-end contributor (team project)",
      fr: "Contributrice front-end (projet d'équipe)",
    },
    highlights: {
      en: [
        "Multi-page website with clear information structure",
        "Visual presentation of game systems and characters",
        "Team collaboration and shared delivery",
      ],
      fr: [
        "Site multi-pages avec une structure d'information claire",
        "Présentation visuelle des systèmes et personnages du jeu",
        "Collaboration en équipe et livraison partagée",
      ],
    },
  },
  {
    id: "api-react",
    slug: "api-react",
    title: "API / React App",
    description: {
      en: "A small React application used to practice consuming APIs and building component-based interfaces.",
      fr: "Une petite application React réalisée pour pratiquer la consommation d'API et la création d'interfaces à base de composants.",
    },
    category: { en: "Web — Practice", fr: "Web — Pratique" },
    categoryKey: "web",
    year: "2024",
    technologies: ["JavaScript", "React", "CSS"],
    githubUrl: "https://github.com/lilsis01234/API",
    previewMode: "github",
    tier: "archive",
    role: {
      en: "Developer",
      fr: "Développeuse",
    },
  },
  {
    id: "moba-backup",
    slug: "moba-backup",
    title: "MOBA Backup",
    description: {
      en: "A backup repository for the MOBA Java project, keeping track of the game's engine and resources.",
      fr: "Un dépôt de sauvegarde du projet MOBA en Java, conservant le moteur du jeu et ses ressources.",
    },
    category: { en: "Software — Archive", fr: "Logiciel — Archive" },
    categoryKey: "opensource",
    year: "2026",
    technologies: ["Java"],
    githubUrl: "https://github.com/lilsis01234/moba_backup",
    previewMode: "github",
    tier: "archive",
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getAdjacent = (slug: string) => {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: undefined, next: undefined };
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  return { prev, next };
};
