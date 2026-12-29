import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const metri: Project = {
  id: "11111111-0000-0000-0000-000000000013",
  slug: "metri",
  title: same("Metri"),
  tagline: {
    es: "App offline-first para registrar entrenamientos, con la interfaz dirigida por SQLite y un widget headless de Android. Beta pública.",
    en: "Offline-first workout tracker with a SQLite-driven UI and a headless Android widget. In public beta.",
  },
  status: "development",
  visibility: "public",
  category: "oss",
  thumbnail: "/images/projects/metri/cover.jpg",
  thumbnailReady: true,
  links: [
    {
      label: { es: "Descargar beta", en: "Download beta" },
      url: "https://metrifitness.com/download",
      type: "live",
      public: true,
    },
    {
      label: { es: "Repositorio", en: "Repository" },
      url: "https://github.com/Ricwolf19/metri-mobile",
      type: "repo",
      public: true,
    },
  ],
  repoUrl: "https://github.com/Ricwolf19/metri-mobile",
  contribution: {
    role: { es: "Autor y único desarrollador", en: "Author and sole developer" },
    period: "2026",
    highlights: [
      {
        es: "App completa: base local en SQLite, motor de entrenamiento, widget de Android y más de 450 archivos de pruebas.",
        en: "The whole app: local SQLite store, workout engine, Android widget and more than 450 test files.",
      },
    ],
  },
  startDate: "2025-09",
  tags: ["oss", "react-native", "expo", "offline-first", "mobile"],
  technologies: techList(
    "reactNative",
    "expo",
    "typescript",
    "react",
    "nativewind",
    "reactHookForm",
    "drizzle",
    "sqlite",
    "mmkv",
    "betterAuth",
    "sentry",
    "vitest",
    "jest",
    "testingLibrary",
    "githubActions",
  ),
};
