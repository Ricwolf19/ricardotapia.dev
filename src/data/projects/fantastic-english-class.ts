import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const fantasticEnglishClass: Project = {
  id: "11111111-0000-0000-0000-000000000017",
  slug: "fantastic-english-class",
  title: same("Fantastic English Class"),
  tagline: {
    es: "Sitio bilingüe para una escuela de inglés independiente en Chihuahua, enfocado en que los alumnos hagan contacto.",
    en: "Bilingual website for an independent English school in Chihuahua, focused on getting students in touch.",
  },
  status: "production",
  visibility: "public",
  category: "marketing",
  thumbnail: "/images/projects/fantastic-english-class/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Sitio", en: "Website" },
      url: "https://fantasticenglishclass.com",
      type: "live",
      public: true,
    },
  ],
  contribution: {
    role: { es: "Autor y único desarrollador", en: "Author and sole developer" },
    period: "2026",
    highlights: [
      {
        es: "Diseño, desarrollo, textos en dos idiomas, SEO y despliegue.",
        en: "Design, development, copy in two languages, SEO and deployment.",
      },
    ],
  },
  startDate: "2026-07",
  tags: ["marketing", "nextjs", "seo", "i18n"],
  technologies: techList(
    "next",
    "react",
    "typescript",
    "tailwind",
    "radix",
    "resend",
    "vercel",
    "githubActions",
  ),
};
