import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const portilloYYoung: Project = {
  id: "11111111-0000-0000-0000-000000000009",
  slug: "portillo-y-young",
  title: same("Portillo y Young"),
  tagline: {
    es: "Sitio corporativo multilingüe para Portillo y Young, con portafolio y formularios de contacto.",
    en: "Multilingual corporate site for Portillo y Young, with a portfolio and contact forms.",
  },
  status: "production",
  visibility: "public",
  category: "marketing",
  thumbnail: "/images/projects/portillo-y-young/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Sitio", en: "Website" },
      url: "https://portilloyyoung.com/en",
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
  startDate: "2024-11",
  tags: ["marketing", "multilingual", "nextjs"],
  technologies: techList(
    "next",
    "react",
    "typescript",
    "tailwind",
    "reactHookForm",
    "zod",
    "resend",
  ),
};
