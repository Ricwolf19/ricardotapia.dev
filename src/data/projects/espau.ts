import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const espau: Project = {
  id: "11111111-0000-0000-0000-000000000002",
  slug: "espau",
  title: same("Espau"),
  tagline: {
    es: "Sitio institucional y sistema clínico interno para Esperanza para el Autismo I.A.P., con los datos de salud de menores cifrados en reposo.",
    en: "Public website and clinical back office for Esperanza para el Autismo I.A.P., with minors' health data encrypted at rest.",
  },
  status: "production",
  visibility: "hybrid",
  category: "platform",
  thumbnail: "/images/projects/espau/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Sitio", en: "Website" },
      url: "https://espau.com/",
      type: "live",
      public: true,
    },
    { label: same("Admin"), url: "https://app-espau.vercel.app/", type: "admin", public: false },
  ],
  contribution: {
    role: { es: "Desarrollador full-stack en el equipo", en: "Full-stack developer on the team" },
    period: "2026",
    highlights: [
      {
        es: "Planeaciones terapéuticas y reportes del sistema clínico.",
        en: "Lesson plans and reports in the clinical back office.",
      },
    ],
  },
  startDate: "2024-09",
  tags: ["platform", "nextjs", "postgresql", "authjs", "healthcare"],
  technologies: techList(
    "next",
    "react",
    "typescript",
    "tailwind",
    "reactHookForm",
    "zod",
    "node",
    "postgres",
    "authjs",
    "vercel",
    "githubActions",
    "onePassword",
  ),
};
