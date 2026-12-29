import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const increscendo: Project = {
  id: "11111111-0000-0000-0000-000000000008",
  slug: "increscendo",
  title: same("Increscendo Eventos"),
  tagline: {
    es: "Sitio corporativo de Increscendo con blog, servicios, cotizador con PDF y catálogos SAT, y panel administrativo.",
    en: "Corporate site for Increscendo with a blog, services, a quote builder with PDF output and SAT catalogs, and an admin panel.",
  },
  status: "production",
  visibility: "hybrid",
  category: "marketing",
  thumbnail: "/images/projects/increscendo/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Sitio", en: "Website" },
      url: "https://increscendoeventos.com/",
      type: "live",
      public: true,
    },
  ],
  contribution: {
    role: { es: "Desarrollador full-stack en el equipo", en: "Full-stack developer on the team" },
    period: "2026",
    highlights: [
      {
        es: "Creación del proyecto, listas administrativas y páginas públicas.",
        en: "Project setup, admin lists and public pages.",
      },
    ],
  },
  startDate: "2025-01",
  tags: ["marketing", "eventos", "nextjs", "postgresql"],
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
    "onePassword",
  ),
};
