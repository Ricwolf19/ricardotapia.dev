import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const agatesFromMexico: Project = {
  id: "11111111-0000-0000-0000-000000000003",
  slug: "agates-from-mexico",
  title: same("Agates From Mexico"),
  tagline: {
    es: "E-commerce de piezas únicas con tienda instalable como PWA, punto de venta presencial con Stripe Terminal y búsqueda tipo Spotlight sobre Postgres.",
    en: "E-commerce for one-of-a-kind pieces with an installable PWA storefront, an in-person POS on Stripe Terminal and Spotlight-style search on Postgres.",
  },
  status: "production",
  visibility: "public",
  category: "ecommerce",
  thumbnail: "/images/projects/agates-from-mexico/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Tienda", en: "Store" },
      url: "https://agatesfrommexico.com/",
      type: "live",
      public: true,
    },
  ],
  contribution: {
    role: { es: "Desarrollador full-stack en el equipo", en: "Full-stack developer on the team" },
    period: "2026",
    highlights: [
      {
        es: "Analítica del sitio con consentimiento previo (GA4 y PostHog) y mapas de calor.",
        en: "Consent-gated site analytics (GA4 and PostHog) with heatmaps.",
      },
      {
        es: "Buena parte de las páginas de producto y las listas del panel con listkit.",
        en: "Much of the product pages, and the admin lists with listkit.",
      },
    ],
  },
  startDate: "2024-08",
  tags: ["ecommerce", "nextjs", "stripe", "rbac", "postgresql"],
  technologies: techList(
    "next",
    "react",
    "typescript",
    "tailwind",
    "zod",
    "postgres",
    "redis",
    "authjs",
    "stripe",
    "paypal",
    "cloudinary",
    "backblaze",
    "resend",
    "posthog",
    "sentry",
    "vercel",
    "githubActions",
    "onePassword",
  ),
};
