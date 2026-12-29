import type { Experience } from "@/types";
import { techList } from "./technologies";

/**
 * Ordered most recent first, so ExperienceTimeline renders it as-is.
 */
export const experiences: Experience[] = [
  {
    id: "exp-corpfiscal",
    role: { es: "Desarrollador Full-Stack", en: "Full-Stack Developer" },
    company: "CorpFiscal",
    location: { es: "Chihuahua, México", en: "Chihuahua, Mexico" },
    type: "freelance",
    startDate: "2025-05",
    isCurrent: true,
    description: {
      es: "Desarrollo de la plataforma operativa interna de un despacho fiscal sobre microservicios Express: 13 aplicaciones en monorepo (legal, clientes, contabilidad, recepción, RH, administración, corporativo y más), con el expediente de cada empresa cliente cifrado y una pizarra colaborativa en tiempo real para sesiones fiscales.",
      en: "Building the internal operating platform of a tax and accounting firm on Express microservices: 13 apps in a monorepo (legal, clients, accounting, reception, HR, administration, corporate and more), with every client company's documents encrypted and a real-time collaborative whiteboard for tax-planning sessions.",
    },
    highlights: [
      {
        es: "Almacenamiento cifrado (AES-256) de los documentos de las empresas cliente, rehecho con permisos por registro.",
        en: "Encrypted storage (AES-256) for client companies' documents, rebuilt with per-record access checks.",
      },
      {
        es: "Pizarra colaborativa en tiempo real con Yjs, WebSockets y Excalidraw; en una prueba de carga local, 200 clientes entraron a una sesión en menos de 0.5 s.",
        en: "Real-time collaborative whiteboard with Yjs, WebSockets and Excalidraw; in a local load test, 200 clients joined a session in under 0.5 s.",
      },
      {
        es: "App de proyectos, API contable de solo lectura en PostgreSQL y permisos en cada ruta.",
        en: "Projects app, read-only accounting API on PostgreSQL and permissions on every route.",
      },
      {
        es: "Facturación con Stripe rehecha en TypeScript y la mayoría de las pruebas automatizadas.",
        en: "Stripe billing rebuilt in TypeScript, and most of the automated tests.",
      },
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
      "postgres",
      "websockets",
      "yjs",
      "excalidraw",
      "stripe",
      "vitest",
    ),
    projects: ["corporativo-fiscal"],
  },
  {
    id: "exp-pibytelabs",
    role: { es: "Desarrollador Full-Stack", en: "Full-Stack Developer" },
    company: "PibyteLabs",
    location: { es: "Remoto, México", en: "Remote, Mexico" },
    type: "freelance",
    startDate: "2025-01",
    isCurrent: true,
    description: {
      es: "Construyo sistemas full-stack para clientes de facturación electrónica, ERP, e-commerce, salud y educación, del modelo de datos al despliegue. Mantengo la librería interna de componentes que comparten los productos y soy autor de listkit y uploaderkit, open source en npm.",
      en: "I build full-stack systems for clients in e-invoicing, ERP, e-commerce, health and education, from the data model to deployment. I maintain the internal component library the products share, and I wrote listkit and uploaderkit, open source on npm.",
    },
    highlights: [
      {
        es: "Facturalandia: facturación por anticipos, motor de impuestos, autenticación propia y asistente de IA con tool calling.",
        en: "Facturalandia: advance-payment billing, tax engine, in-house authentication and a tool-calling AI assistant.",
      },
      {
        es: "Café Combate: facturación desde el servidor con bloqueo en Redis, para que un reintento nunca emita dos veces.",
        en: "Café Combate: server-side invoicing with a Redis lease, so a retry never issues an invoice twice.",
      },
      {
        es: "Tiempo de emisión por factura de 13 a 4.5 min; errores fiscales de 12 a 3 por mes.",
        en: "Time per invoice from 13 to 4.5 min; fiscal errors from 12 to 3 per month.",
      },
    ],
    technologies: techList(
      "react",
      "typescript",
      "next",
      "vite",
      "tailwind",
      "reactRouter",
      "tanstackQuery",
      "zustand",
      "reactHookForm",
      "zod",
      "node",
      "express",
      "postgres",
      "mongodb",
      "redis",
      "drizzle",
      "dexie",
      "vitest",
    ),
    projects: [
      "facturalandia",
      "cafe-combate",
      "espau",
      "agates-from-mexico",
      "danny-cuevas",
      "increscendo",
      "portillo-y-young",
      "chachitos",
      "listkit",
      "uploaderkit",
    ],
  },
  {
    id: "exp-sid",
    role: { es: "Desarrollador Full-Stack", en: "Full-Stack Developer" },
    company: "SID Enterprise",
    location: { es: "Chihuahua, México", en: "Chihuahua, Mexico" },
    type: "full-time",
    startDate: "2024-12",
    endDate: "2025-04",
    isCurrent: false,
    description: {
      es: "Aplicaciones Java empresariales sobre un framework propio basado en Struts. Integración IoT mediante APIs REST/HTTP. Módulos de comunicación multiplataforma para el seguimiento de inventarios en tiempo real. Administración de bases de datos MySQL.",
      en: "Enterprise Java applications on a custom Struts-based framework. IoT integration through REST/HTTP APIs. Cross-platform communication modules for real-time inventory tracking. MySQL database administration.",
    },
    technologies: techList("java", "struts", "restApi", "iot", "mysql"),
  },
  {
    id: "exp-honeywell",
    role: { es: "Practicante de TI", en: "IT Intern" },
    company: "Honeywell Intelligrated",
    location: { es: "Chihuahua, México", en: "Chihuahua, Mexico" },
    type: "internship",
    startDate: "2024-05",
    endDate: "2025-05",
    isCurrent: false,
    description: {
      es: "Prácticas profesionales en la planta de Chihuahua: aplicaciones web internas, el muro de KPIs de producción y los pipelines de datos que lo alimentan desde Oracle EBS.",
      en: "Internship at the Chihuahua plant: internal web applications, the production KPI wall and the data pipelines that feed it from Oracle EBS.",
    },
    highlights: [
      {
        es: "Desarrollé más de 20 aplicaciones web internas sobre IIS (ASP.NET MVC 5, VB.NET, Entity Framework 6, SQL Server) para producción, calidad, embarques, inventario, auditorías 5S y control de acceso de visitantes.",
        en: "Developed 20+ internal web apps on IIS (ASP.NET MVC 5, VB.NET, Entity Framework 6, SQL Server) for production, quality, shipping, inventory, 5S audits and visitor access control.",
      },
      {
        es: "Construí Honeywall, el muro de KPIs de la planta (Highcharts + AdminLTE), proyectado en la pantalla LED del piso de producción.",
        en: "Built Honeywall, the plant KPI wall (Highcharts + AdminLTE), shown on the production-floor LED screen.",
      },
      {
        es: "Automaticé los pipelines de datos de Oracle EBS a SQL Server con ~28 tareas programadas en VBA, VBScript y PowerShell, orquestadas con Task Scheduler.",
        en: "Automated the data pipelines from Oracle EBS to SQL Server with ~28 scheduled VBA, VBScript and PowerShell jobs, orchestrated by Task Scheduler.",
      },
      {
        es: "Reduje el reporte de partes embarcadas de 4 h 30 min a 10 min y subí la tasa de éxito de datos de 95 % a 99.9 %.",
        en: "Cut the shipped-parts report from 4 h 30 min to 10 min and raised the data success rate from 95% to 99.9%.",
      },
      {
        es: "Java: servlets en Tomcat y una app Swing para imprimir etiquetas en impresoras Honeywell PM43.",
        en: "Java: Tomcat servlets and a Swing app that prints labels on Honeywell PM43 printers.",
      },
      {
        es: "Migré a .NET 4.8 sobre IIS el Andon heredado en WebForms.",
        en: "Migrated the legacy WebForms Andon to .NET 4.8 on IIS.",
      },
    ],
    technologies: techList(
      "aspnet",
      "vbnet",
      "dotnet",
      "sqlServer",
      "oracleErp",
      "vba",
      "java",
      "iis",
      "powershell",
      "powerAutomate",
    ),
    projects: ["honeywell"],
    image: {
      src: "/images/experience/honeywell.jpg",
      alt: {
        es: "Honeywall, el muro de KPIs de la planta, en la pantalla LED del piso de producción",
        en: "Honeywall, the plant KPI wall, on the production-floor LED screen",
      },
      width: 1039,
      height: 805,
    },
  },
];

/** Home preview: the three most recent roles. */
export const recentExperience = experiences.slice(0, 3);
