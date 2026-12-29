import type { StackGroup } from "@/types";
import { techList } from "./technologies";

/**
 * Curated, ordered groups for /stack. Group labels come from messages
 * (`stack.groups.<id>`); order inside a group is display order. The catalog in
 * technologies.ts holds everything ever used; this is the subset worth showing.
 */
export const stackGroups: StackGroup[] = [
  {
    id: "frontend",
    technologies: techList(
      "typescript",
      "react",
      "next",
      "tailwind",
      "radix",
      "vite",
      "reactRouter",
      "tanstackQuery",
      "zustand",
      "reactHookForm",
      "angular",
    ),
  },
  {
    id: "backend",
    technologies: techList(
      "node",
      "express",
      "zod",
      "authjs",
      "betterAuth",
      "stripe",
      "paypal",
      "facturapi",
      "resend",
      "socketio",
      "websockets",
      "restApi",
      "java",
      "csharp",
      "dotnet",
      "aspnet",
      "vbnet",
      "vba",
    ),
  },
  {
    id: "database",
    technologies: techList(
      "postgres",
      "drizzle",
      "prisma",
      "neon",
      "mongodb",
      "mongoose",
      "mysql",
      "sqlServer",
      "oracleErp",
      "redis",
      "sqlite",
      "dexie",
      "firebase",
    ),
  },
  {
    id: "ai",
    technologies: techList(
      "claudeCode",
      "claudeDesktop",
      "chatgpt",
      "gemini",
      "kimi",
      "kimiCode",
      "minimax",
      "windsurf",
      "orca",
      "agentSkills",
      "llmApis",
      "toolCalling",
    ),
  },
  {
    id: "testing",
    technologies: techList("vitest", "jest", "testingLibrary", "playwright"),
  },
  {
    id: "devops",
    technologies: techList(
      "vercel",
      "heroku",
      "aws",
      "awsS3",
      "gcs",
      "backblaze",
      "cloudinary",
      "iis",
      "docker",
      "githubActions",
      "sentry",
      "onePassword",
    ),
  },
  {
    id: "mobileGames",
    technologies: techList("reactNative", "expo", "nativewind", "flutter", "dart", "unity"),
  },
  {
    id: "tooling",
    technologies: techList(
      "turborepo",
      "posthog",
      "powershell",
      "powerAutomate",
      "excalidraw",
      "yjs",
    ),
  },
  {
    id: "workflow",
    technologies: techList("obsidian", "herdr", "zen", "raycast", "rectangle"),
  },
];

/** Home preview: a dozen names, hand-ordered. Must be a subset of `stackGroups`. */
export const stackHighlights = techList(
  "typescript",
  "react",
  "next",
  "node",
  "express",
  "postgres",
  "mongodb",
  "reactNative",
  "expo",
  "tailwind",
  "playwright",
  "claudeCode",
);
