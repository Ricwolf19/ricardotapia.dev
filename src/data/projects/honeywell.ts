import type { Project } from "@/types";
import { techList } from "../technologies";

// Internship work: a public case study with no public URL.
export const honeywell: Project = {
  id: "11111111-0000-0000-0000-000000000012",
  slug: "honeywell",
  title: {
    es: "Honeywell: plataforma interna de planta",
    en: "Honeywell: internal plant platform",
  },
  tagline: {
    es: "Más de 20 apps web internas, el muro de KPIs Honeywall y ~28 tareas programadas que llevan datos de Oracle EBS a SQL Server en una planta de manufactura.",
    en: "20+ internal web apps, the Honeywall KPI wall and ~28 scheduled jobs moving data from Oracle EBS to SQL Server at a manufacturing plant.",
  },
  status: "production",
  visibility: "private",
  category: "platform",
  noLinkReason: "internal",
  thumbnail: "/images/projects/honeywell/cover.jpg",
  // The plant photo belongs to /experience; the card keeps the placeholder.
  // gallery: ["/images/projects/honeywell/gallery/01.jpg"] (add screenshots here).
  links: [],
  startDate: "2024-05",
  launchDate: "2025-05",
  tags: [
    "internal-tools",
    "aspnet-mvc",
    "vbnet",
    "sql-server",
    "oracle-ebs",
    "etl",
    "kpi-dashboard",
    "manufacturing",
  ],
  technologies: techList(
    "aspnet",
    "vbnet",
    "dotnet",
    "sqlServer",
    "oracleErp",
    "vba",
    "powershell",
    "java",
    "iis",
  ),
};
