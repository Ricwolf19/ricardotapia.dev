import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const metriInfo: Project = {
  id: "11111111-0000-0000-0000-000000000014",
  slug: "metri-info",
  title: same("Metri Web"),
  tagline: {
    es: "Suite web gratuita de fitness en español e inglés: 18 calculadoras compartibles, base de conocimiento bilingüe y PWA con SEO server-first.",
    en: "Free fitness web suite in English and Spanish: 18 shareable calculators, a bilingual knowledge base and a PWA with server-first SEO.",
  },
  status: "production",
  visibility: "public",
  category: "platform",
  thumbnail: "/images/projects/metri-info/cover.jpg",
  thumbnailReady: true,
  gallery: [
    "/images/projects/metri-info/gallery/01-tools.jpg",
    "/images/projects/metri-info/gallery/02-1rm.jpg",
    "/images/projects/metri-info/gallery/03-exercises.jpg",
  ],
  links: [
    {
      label: { es: "Sitio", en: "Website" },
      url: "https://metrifitness.com",
      type: "live",
      public: true,
    },
  ],
  contribution: {
    role: { es: "Autor y único desarrollador", en: "Author and sole developer" },
    period: "2026",
    highlights: [
      {
        es: "Producto, diseño, desarrollo, contenido y pruebas, incluidas pruebas de navegador con Playwright.",
        en: "Product, design, development, content and tests, including browser tests with Playwright.",
      },
    ],
  },
  startDate: "2026-01",
  tags: ["platform", "nextjs", "pwa", "seo", "i18n", "open-source"],
  technologies: techList(
    "next",
    "react",
    "typescript",
    "tailwind",
    "radix",
    "reactHookForm",
    "drizzle",
    "neon",
    "betterAuth",
    "posthog",
    "resend",
    "sentry",
    "vitest",
    "playwright",
    "vercel",
    "githubActions",
  ),
};
