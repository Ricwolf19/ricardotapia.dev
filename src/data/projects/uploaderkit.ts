import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const uploaderkit: Project = {
  id: "11111111-0000-0000-0000-000000000015",
  slug: "uploaderkit",
  title: same("uploaderkit"),
  tagline: {
    es: "Capa full-stack de subida de archivos para React y Node, con contrato compartido entre cliente y servidor, hook headless y proveedores para GCS y S3.",
    en: "Full-stack file upload layer for React and Node, with a shared client/server contract, a headless hook and GCS and S3 providers.",
  },
  status: "production",
  visibility: "public",
  category: "oss",
  thumbnail: "/images/projects/uploaderkit/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Documentación", en: "Documentation" },
      url: "https://thekits.dev/uploaderkit",
      type: "docs",
      public: true,
    },
    {
      label: same("npm"),
      url: "https://www.npmjs.com/package/uploaderkit",
      type: "npm",
      public: true,
    },
    {
      label: { es: "Repositorio", en: "Repository" },
      url: "https://github.com/Ricwolf19/uploaderkit",
      type: "repo",
      public: true,
    },
  ],
  repoUrl: "https://github.com/Ricwolf19/uploaderkit",
  contribution: {
    role: { es: "Autor y único desarrollador", en: "Author and sole developer" },
    period: "2026",
    highlights: [
      {
        es: "Contrato único entre navegador y servidor, proveedores GCS y S3 y cifrado AES-256-GCM.",
        en: "One contract between browser and server, GCS and S3 providers and AES-256-GCM encryption.",
      },
    ],
  },
  startDate: "2026-08",
  tags: ["oss", "react", "library", "typescript", "npm"],
  technologies: techList(
    "react",
    "typescript",
    "node",
    "express",
    "next",
    "awsS3",
    "gcs",
    "vite",
    "tailwind",
    "vitest",
    "testingLibrary",
    "githubActions",
  ),
};
