import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const listkit: Project = {
  id: "11111111-0000-0000-0000-000000000010",
  slug: "listkit",
  title: same("listkit"),
  tagline: {
    es: "Librería React para vistas de lista estandarizadas: 10 subpath exports compatibles con tree-shaking, filtros avanzados validados al leer la URL y exportación CSV idéntica byte a byte.",
    en: "A React library for standardized list views: 10 tree-shakeable subpath exports, advanced filters validated on read and byte-identical CSV export.",
  },
  status: "production",
  visibility: "public",
  category: "oss",
  thumbnail: "/images/projects/listkit/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Documentación", en: "Documentation" },
      url: "https://thekits.dev/listkit",
      type: "docs",
      public: true,
    },
    {
      label: same("npm"),
      url: "https://www.npmjs.com/package/listkit",
      type: "npm",
      public: true,
    },
    {
      label: { es: "Repositorio", en: "Repository" },
      url: "https://github.com/Ricwolf19/listkit",
      type: "repo",
      public: true,
    },
  ],
  repoUrl: "https://github.com/Ricwolf19/listkit",
  contribution: {
    role: { es: "Autor y único desarrollador", en: "Author and sole developer" },
    period: "2026",
    highlights: [
      {
        es: "Diseño de la API, implementación, documentación y publicación automatizada en npm.",
        en: "API design, implementation, documentation and automated npm releases.",
      },
    ],
  },
  startDate: "2026-05",
  launchDate: "2026-08",
  tags: ["oss", "react", "library", "typescript", "npm"],
  technologies: techList(
    "react",
    "typescript",
    "tailwind",
    "vite",
    "tanstackQuery",
    "reactRouter",
    "next",
    "vitest",
    "testingLibrary",
    "githubActions",
  ),
};
