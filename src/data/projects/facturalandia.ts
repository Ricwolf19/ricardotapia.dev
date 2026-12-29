import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const facturalandia: Project = {
  id: "11111111-0000-0000-0000-000000000007",
  slug: "facturalandia",
  title: same("Facturalandia"),
  tagline: {
    es: "SaaS de facturación electrónica CFDI 4.0, multi-tenant con aislamiento real por organización, autenticación propia y sincronización en tiempo real.",
    en: "CFDI 4.0 electronic invoicing SaaS, multi-tenant with real isolation per organization, in-house auth and real-time sync.",
  },
  status: "production",
  visibility: "private",
  category: "saas",
  priority: true,
  loginRequired: true,
  thumbnail: "/images/projects/facturalandia/cover.jpg",
  thumbnailReady: true,
  gallery: [
    "/images/projects/facturalandia/gallery/01-sales.jpg",
    "/images/projects/facturalandia/gallery/02-invoices.jpg",
    "/images/projects/facturalandia/gallery/03-new-invoice.jpg",
  ],
  links: [],
  contribution: {
    role: { es: "Principal contribuidor", en: "Main contributor" },
    period: "2025 – 2026",
    highlights: [
      {
        es: "Facturación por anticipos: ventas cobradas en partes, con notas de crédito automáticas y totales exactos al centavo entre empresas intermediarias.",
        en: "Advance-payment billing: sales paid in parts, with automatic credit notes and totals exact to the cent across intermediary companies.",
      },
      {
        es: "Autenticación propia en lugar de Firebase: contraseñas con argon2id, sesiones y permisos en cada ruta.",
        en: "In-house authentication in place of Firebase: argon2id passwords, sessions and permissions on every route.",
      },
      {
        es: "Asistente de IA con tool calling que consulta registros reales según los permisos del usuario, con cinco proveedores de LLM, respaldo entre ellos y límite de gasto.",
        en: "Tool-calling AI assistant that reads live records within the user's permissions, with five LLM providers, fallback between them and spending limits.",
      },
      {
        es: "Control de timbrado: detecta duplicados y volúmenes anormales antes de emitir una factura, que no se puede deshacer.",
        en: "Stamping guard: catches duplicates and abnormal volume before a tax invoice is issued, which cannot be undone.",
      },
      {
        es: "Motor de impuestos compartido entre navegador y API, y 222 de los 329 archivos de pruebas.",
        en: "A tax engine shared by browser and API, and 222 of the 329 test files.",
      },
    ],
  },
  startDate: "2025-03",
  tags: [
    "saas",
    "facturacion",
    "cfdi",
    "multi-tenant",
    "mongodb",
    "tanstack-query",
    "react-hook-form",
    "zod",
  ],
  technologies: techList(
    "react",
    "typescript",
    "vite",
    "tailwind",
    "reactRouter",
    "tanstackQuery",
    "zustand",
    "reactHookForm",
    "zod",
    "node",
    "express",
    "mongodb",
    "mongoose",
    "facturapi",
    "stripe",
    "gcs",
    "llmApis",
    "toolCalling",
    "vitest",
    "turborepo",
    "heroku",
    "githubActions",
    "onePassword",
  ),
};
