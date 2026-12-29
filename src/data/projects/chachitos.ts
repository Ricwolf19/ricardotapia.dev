import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const chachitos: Project = {
  id: "11111111-0000-0000-0000-000000000005",
  slug: "chachitos",
  title: same("Chachitos"),
  tagline: {
    es: "Sitio web institucional de Chachitos, con localizador de tiendas en Google Maps.",
    en: "Official website for Chachitos, with a Google Maps store locator.",
  },
  status: "production",
  visibility: "public",
  category: "marketing",
  thumbnail: "/images/projects/chachitos/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Sitio", en: "Website" },
      url: "https://webpage-indol-five.vercel.app/",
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
  startDate: "2024-05",
  tags: ["marketing", "nextjs", "google-maps", "tailwind"],
  technologies: techList("next", "react", "typescript", "tailwind", "resend", "onePassword"),
};
