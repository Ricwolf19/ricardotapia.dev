import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const corporativoFiscal: Project = {
  id: "11111111-0000-0000-0000-000000000006",
  slug: "corporativo-fiscal",
  title: same("Corporativo Fiscal"),
  tagline: {
    es: "Plataforma operativa interna de un despacho fiscal: 13 apps, expediente digital cifrado, 2FA y pizarra colaborativa en tiempo real.",
    en: "Internal operating platform for a tax firm: 13 apps, encrypted digital records, 2FA and a real-time collaborative whiteboard.",
  },
  status: "production",
  visibility: "private",
  category: "platform",
  priority: true,
  loginRequired: true,
  thumbnail: "/images/projects/corporativo-fiscal/cover.jpg",
  thumbnailReady: true,
  gallery: [
    "/images/projects/corporativo-fiscal/gallery/01-whiteboard.jpg",
    "/images/projects/corporativo-fiscal/gallery/02-projects.jpg",
    "/images/projects/corporativo-fiscal/gallery/03-companies.jpg",
    "/images/projects/corporativo-fiscal/gallery/04-project-sales.jpg",
  ],
  links: [
    { label: same("Legal"), url: "https://legal.corpfiscal.com.mx/", type: "admin", public: false },
  ],
  contribution: {
    role: {
      es: "Desarrollador full-stack, principal contribuidor desde 2025",
      en: "Full-stack developer, main contributor since 2025",
    },
    period: "2025 – 2026",
    highlights: [
      {
        es: "Almacenamiento cifrado (AES-256) para los documentos de cada empresa cliente, con revisión de permisos por registro en cada descarga.",
        en: "Encrypted storage (AES-256) for each client company's documents, with a per-record permission check on every download.",
      },
      {
        es: "Pizarra colaborativa en tiempo real con Yjs, Socket.IO y Excalidraw, con invitados por QR. En una prueba de carga local, 200 clientes entraron a una sesión de 24 páginas en menos de 0.5 s.",
        en: "Real-time collaborative whiteboard with Yjs, Socket.IO and Excalidraw, with QR guests. In a local load test, 200 clients joined a 24-page session in under 0.5 s.",
      },
      {
        es: "App de proyectos: ventas, facturas, complementos de pago y evidencias por proyecto.",
        en: "Projects app: sales, invoices, payment complements and evidence per project.",
      },
      {
        es: "API contable de solo lectura sobre PostgreSQL, con límites de tiempo por consulta y aviso de datos desactualizados.",
        en: "Read-only accounting API on PostgreSQL, with query timeouts and stale-data alerts.",
      },
      {
        es: "Permisos en cada ruta de la API y 157 de los 242 archivos de pruebas.",
        en: "Permissions on every API route, and 157 of the 242 test files.",
      },
    ],
  },
  startDate: "2025-05",
  tags: ["platform", "microservicios", "express", "websockets", "cfdi"],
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
    "postgres",
    "websockets",
    "socketio",
    "yjs",
    "excalidraw",
    "facturapi",
    "stripe",
    "gcs",
    "vitest",
    "turborepo",
    "heroku",
    "githubActions",
    "onePassword",
  ),
  apps: [
    {
      name: same("Legal"),
      slug: "legal",
      description: {
        es: "Gestión de servicios legales y expedientes.",
        en: "Legal services and case file management.",
      },
      url: "https://legal.corpfiscal.com.mx/",
      features: [
        { es: "Expedientes", en: "Case files" },
        { es: "Documentos", en: "Documents" },
      ],
      public: false,
    },
    {
      name: { es: "Clientes", en: "Clients" },
      slug: "customers",
      description: {
        es: "Atención y seguimiento de clientes.",
        en: "Client service and follow-up.",
      },
      url: "https://clientes.corpfiscal.com.mx/",
      features: [same("CRM"), { es: "Seguimiento", en: "Follow-up" }],
      public: false,
    },
    {
      name: { es: "Recepción", en: "Reception" },
      slug: "reception",
      description: {
        es: "Recepción y control de documentos.",
        en: "Document intake and tracking.",
      },
      url: "https://recepcion.corpfiscal.com.mx/",
      features: [{ es: "Documentos entrantes", en: "Incoming documents" }],
      public: false,
    },
    {
      name: { es: "RH", en: "HR" },
      slug: "rh",
      description: { es: "Recursos humanos.", en: "Human resources." },
      url: "https://rh.corpfiscal.com.mx/",
      features: [
        { es: "Nómina", en: "Payroll" },
        { es: "Personal", en: "Staff" },
      ],
      public: false,
    },
    {
      name: { es: "Materialización", en: "Materialization" },
      slug: "materialization",
      description: {
        es: "Materialización de operaciones.",
        en: "Supporting evidence for business transactions.",
      },
      url: "https://materializacion.corpfiscal.com.mx/",
      features: [{ es: "Operaciones", en: "Transactions" }],
      public: false,
    },
    {
      name: same("Visión Fiscal"),
      slug: "visionfiscal",
      description: {
        es: "Pizarra colaborativa en tiempo real con Excalidraw y Yjs.",
        en: "Real-time collaborative whiteboard with Excalidraw and Yjs.",
      },
      url: "https://visionfiscal.corpfiscal.com.mx/",
      features: [
        { es: "Tiempo real (Socket.io)", en: "Real time (Socket.io)" },
        same("Excalidraw"),
        same("Yjs CRDT"),
      ],
      public: false,
    },
    {
      name: same("Landiabar"),
      slug: "landiabar",
      description: { es: "Módulo Landiabar del corporativo.", en: "The firm's Landiabar module." },
      url: "https://landiabar.corpfiscal.com.mx/",
      features: [{ es: "Módulo especializado", en: "Specialized module" }],
      public: false,
    },
    {
      name: same("Admin"),
      slug: "admin",
      description: {
        es: "Administración central y configuración.",
        en: "Central administration and settings.",
      },
      url: "https://admin.corpfiscal.com.mx/",
      features: [
        { es: "Configuración", en: "Settings" },
        { es: "Usuarios", en: "Users" },
      ],
      public: false,
    },
  ],
};
