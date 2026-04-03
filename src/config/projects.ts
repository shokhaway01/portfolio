export interface Project {
  id: string;
  title: {
    uz: string;
    ru: string;
    en: string;
  };
  description: {
    uz: string;
    ru: string;
    en: string;
  };
  longDescription: {
    uz: string;
    ru: string;
    en: string;
  };
  tags: string[];
  imageUrl: string;
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "pbc-lemon",
    title: {
      uz: "PBC Lemon",
      ru: "PBC Lemon",
      en: "PBC Lemon",
    },
    description: {
      uz: "Biznes veb-ilovasi zamonaviy UI/UX",
      ru: "Веб-приложение для бизнеса с современным UI/UX",
      en: "Business web application with modern UI/UX",
    },
    longDescription: {
      uz: "PBC Lemon - bu kengaytirilgan biznes boshqaruv tizimi.",
      ru: "PBC Lemon - это расширенная система управления бизнесом.",
      en: "PBC Lemon is an extended business management system.",
    },
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    imageUrl: "/images/projects/pbc-lemon.jpg",
    liveUrl: "https://pbc-lemon.uz",
    githubUrl: null,
    featured: true,
  },
  {
    id: "portfolio-v1",
    title: {
      uz: "Shaxsiy Portfolyo",
      ru: "Личное Портфолио",
      en: "Personal Portfolio",
    },
    description: {
      uz: "Zamonaviy shaxsiy veb-sayt",
      ru: "Современный личный сайт",
      en: "Modern personal website",
    },
    longDescription: {
      uz: "Ijodiy va interaktiv shaxsiy portfolyo sayti.",
      ru: "Творческий и интерактивный сайт-портфолио.",
      en: "Creative and interactive personal portfolio website.",
    },
    tags: ["React", "GSAP", "Three.js"],
    imageUrl: "/images/projects/portfolio.jpg",
    liveUrl: null,
    githubUrl: "https://github.com",
    featured: false,
  },
];
