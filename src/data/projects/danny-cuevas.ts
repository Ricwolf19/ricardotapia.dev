import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const dannyCuevas: Project = {
  id: "11111111-0000-0000-0000-000000000004",
  slug: "danny-cuevas",
  title: same("Danny Cuevas"),
  tagline: {
    es: "Portafolio fotográfico con panel administrativo para gestionar álbumes e imágenes.",
    en: "Photography portfolio with an admin panel for managing albums and images.",
  },
  status: "production",
  visibility: "public",
  category: "marketing",
  thumbnail: "/images/projects/danny-cuevas/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Sitio", en: "Website" },
      url: "https://www.dannycuevas.com/",
      type: "live",
      public: true,
    },
  ],
  contribution: {
    role: { es: "Colaborador", en: "Contributor" },
    period: "2025 – 2026",
    highlights: [
      {
        es: "Desarrollo de partes de la interfaz junto con el equipo.",
        en: "Built parts of the interface with the team.",
      },
    ],
  },
  startDate: "2024-07",
  tags: ["portfolio", "nextjs", "postgresql", "backblaze-b2"],
  technologies: techList(
    "next",
    "react",
    "typescript",
    "tailwind",
    "reactHookForm",
    "zod",
    "postgres",
    "authjs",
    "backblaze",
    "resend",
    "githubActions",
    "onePassword",
  ),
};
