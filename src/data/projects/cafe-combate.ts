import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const cafeCombate: Project = {
  id: "11111111-0000-0000-0000-000000000001",
  slug: "cafe-combate",
  title: same("Café Combate"),
  tagline: {
    es: "Monorepo que opera todo el negocio de una cafetería multisucursal: 13 apps, offline-first y flujo completo de requisiciones.",
    en: "A monorepo that runs an entire multi-branch coffee business: 13 apps, offline-first, with a complete requisition flow.",
  },
  status: "production",
  visibility: "hybrid",
  category: "erp",
  thumbnail: "/images/projects/cafe-combate/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: same("Landing"),
      url: "https://www.cafecombate.com/",
      type: "landing",
      public: true,
    },
  ],
  contribution: {
    role: { es: "Desarrollador full-stack en el equipo", en: "Full-stack developer on the team" },
    period: "2025 – 2026",
    highlights: [
      {
        es: "Módulos por dominio (facturas, requisiciones, proveedores, clientes) que varias apps reutilizan.",
        en: "Domain modules (invoices, requisitions, suppliers, customers) reused across several apps.",
      },
      {
        es: "Facturación desde el servidor: un reintento encuentra la factura ya emitida en lugar de timbrarla dos veces.",
        en: "Server-side invoicing: a retry finds the invoice already issued instead of stamping it twice.",
      },
      {
        es: "Bloqueo en Redis que falla cerrado: si Redis o PostgreSQL no responden, no se emite nada.",
        en: "A Redis lease that fails closed: if Redis or PostgreSQL is down, nothing is issued.",
      },
      {
        es: "Escritura de los registros certificados en la base offline-first (Dexie) con la que trabajan las sucursales.",
        en: "Writing certified records into the offline-first store (Dexie) the branches work on.",
      },
      {
        es: "Cancelaciones y webhooks idempotentes, y 165 de los 229 archivos de pruebas.",
        en: "Idempotent cancellations and webhooks, and 165 of the 229 test files.",
      },
    ],
  },
  startDate: "2024-01",
  launchDate: "2024-06",
  tags: ["erp", "cfdi", "react", "offline-first", "multi-tenant"],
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
    "dexie",
    "node",
    "express",
    "drizzle",
    "postgres",
    "redis",
    "facturapi",
    "gcs",
    "cloudinary",
    "jest",
    "testingLibrary",
    "turborepo",
    "heroku",
    "githubActions",
  ),
  apps: [
    {
      name: { es: "Almacén", en: "Warehouse" },
      slug: "almacen",
      description: {
        es: "Control de inventario y existencias.",
        en: "Inventory and stock control.",
      },
      url: "https://almacen.cafecombate.mx",
      features: [
        { es: "Inventario en tiempo real", en: "Real-time inventory" },
        { es: "Movimientos de inventario", en: "Inventory movements" },
      ],
      public: false,
    },
    {
      name: { es: "Compras", en: "Purchasing" },
      slug: "compras",
      description: {
        es: "Gestión de órdenes de compra a proveedores.",
        en: "Supplier purchase order management.",
      },
      url: "https://compras.cafecombate.mx",
      features: [
        { es: "Órdenes de compra", en: "Purchase orders" },
        { es: "Proveedores", en: "Suppliers" },
      ],
      public: false,
    },
    {
      name: { es: "Producción", en: "Production" },
      slug: "produccion",
      description: {
        es: "Tostado y control de lotes de producción.",
        en: "Roasting and production batch control.",
      },
      url: "https://produccion.cafecombate.mx",
      features: [
        { es: "Lotes de tostado", en: "Roasting batches" },
        { es: "Trazabilidad", en: "Traceability" },
      ],
      public: false,
    },
    {
      name: { es: "Ventas", en: "Sales" },
      slug: "ventas",
      description: {
        es: "Punto de venta y gestión comercial.",
        en: "Point of sale and sales management.",
      },
      url: "https://ventas.cafecombate.mx",
      features: [same("POS"), { es: "Reportes de venta", en: "Sales reports" }],
      public: false,
    },
    {
      name: { es: "Facturación", en: "Invoicing" },
      slug: "facturacion",
      description: {
        es: "Facturación electrónica CFDI 4.0 ante el SAT.",
        en: "CFDI 4.0 electronic invoicing with the SAT.",
      },
      url: "https://facturacion.cafecombate.mx",
      features: [same("CFDI 4.0"), { es: "Timbrado SAT", en: "SAT invoice stamping" }],
      public: false,
    },
    {
      name: { es: "Pagos", en: "Payments" },
      slug: "pagos",
      description: {
        es: "Conciliación y registro de pagos.",
        en: "Payment reconciliation and records.",
      },
      url: "https://pagos.cafecombate.mx",
      features: [
        { es: "Conciliación", en: "Reconciliation" },
        { es: "Cuentas por cobrar", en: "Accounts receivable" },
      ],
      public: false,
    },
    {
      name: same("Admin"),
      slug: "admin",
      description: {
        es: "Administración central y configuración.",
        en: "Central administration and settings.",
      },
      url: "https://admin.cafecombate.mx",
      features: [
        { es: "Configuración", en: "Settings" },
        { es: "Usuarios", en: "Users" },
        same("Roles"),
      ],
      public: false,
    },
    {
      name: same("Auth"),
      slug: "auth",
      description: {
        es: "Autenticación y autorización centralizada.",
        en: "Centralized authentication and authorization.",
      },
      url: "https://auth.cafecombate.mx",
      features: [same("SSO"), { es: "Roles y permisos", en: "Roles and permissions" }],
      public: false,
    },
  ],
};
