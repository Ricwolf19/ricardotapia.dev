import type { Technology } from "@/types";

/**
 * Central technology catalog. Reuse these references in
 * projects/ and experience.ts instead of redefining inline objects (DRY).
 */
export const tech = {
  // frontend
  react: { name: "React", slug: "react", url: "https://react.dev" },
  next: { name: "Next.js", slug: "nextjs", url: "https://nextjs.org" },
  typescript: {
    name: "TypeScript",
    slug: "typescript",
    url: "https://www.typescriptlang.org",
  },
  tailwind: {
    name: "Tailwind CSS",
    slug: "tailwind",
    url: "https://tailwindcss.com",
  },
  reactNative: {
    name: "React Native",
    slug: "react-native",
    url: "https://reactnative.dev",
  },
  nativewind: {
    name: "NativeWind",
    slug: "nativewind",
    url: "https://www.nativewind.dev",
  },

  // tooling
  vite: { name: "Vite", slug: "vite", url: "https://vitejs.dev" },
  expo: { name: "Expo", slug: "expo", url: "https://expo.dev" },
  posthog: { name: "PostHog", slug: "posthog", url: "https://posthog.com" },
  excalidraw: { name: "Excalidraw", slug: "excalidraw" },
  yjs: { name: "YJS", slug: "yjs" },
  powerAutomate: { name: "Power Automate", slug: "power-automate" },
  powershell: { name: "PowerShell", slug: "powershell" },
  vitest: { name: "Vitest", slug: "vitest", url: "https://vitest.dev" },
  playwright: {
    name: "Playwright",
    slug: "playwright",
    url: "https://playwright.dev",
  },
  testingLibrary: {
    name: "Testing Library",
    slug: "testing-library",
    url: "https://testing-library.com",
  },
  turborepo: {
    name: "Turborepo",
    slug: "turborepo",
    url: "https://turbo.build",
  },

  // backend
  node: { name: "Node.js", slug: "nodejs", url: "https://nodejs.org" },
  express: { name: "Express", slug: "express" },
  authjs: { name: "Auth.js", slug: "authjs", url: "https://authjs.dev" },
  socketio: { name: "Socket.io", slug: "socketio", url: "https://socket.io" },
  stripe: { name: "Stripe", slug: "stripe", url: "https://stripe.com" },
  paypal: { name: "PayPal", slug: "paypal" },
  facturapi: { name: "FACTURAPI", slug: "facturapi" },
  resend: { name: "Resend", slug: "resend", url: "https://resend.com" },
  betterAuth: {
    name: "Better Auth",
    slug: "better-auth",
    url: "https://www.better-auth.com",
  },
  reactRouter: { name: "React Router", slug: "react-router" },
  angular: { name: "Angular", slug: "angular", url: "https://angular.dev" },
  tanstackQuery: {
    name: "TanStack Query",
    slug: "tanstack-query",
    url: "https://tanstack.com/query",
  },
  zustand: {
    name: "Zustand",
    slug: "zustand",
    url: "https://zustand.docs.pmnd.rs",
  },
  reactHookForm: {
    name: "React Hook Form",
    slug: "react-hook-form",
    url: "https://react-hook-form.com",
  },
  zod: { name: "Zod", slug: "zod", url: "https://zod.dev" },
  csharp: { name: "C#", slug: "csharp" },
  dotnet: { name: ".NET Framework", slug: "dotnet" },
  java: { name: "Java", slug: "java" },
  struts: { name: "Struts", slug: "struts" },
  vbnet: { name: "VB.NET", slug: "vbnet" },
  vba: { name: "VBA", slug: "vba" },
  aspnet: { name: "ASP.NET MVC", slug: "aspnet-mvc" },
  restApi: { name: "REST API", slug: "rest-api" },
  websockets: { name: "WebSockets", slug: "websockets" },
  iot: { name: "IoT", slug: "iot" },

  // database
  postgres: { name: "PostgreSQL", slug: "postgresql" },
  redis: { name: "Redis", slug: "redis" },
  mongodb: { name: "MongoDB", slug: "mongodb" },
  mysql: { name: "MySQL", slug: "mysql" },
  sqlServer: { name: "SQL Server", slug: "sql-server" },
  oracleErp: { name: "Oracle EBS", slug: "oracle-erp" },
  dexie: { name: "Dexie", slug: "dexie" },
  firebase: { name: "Firebase", slug: "firebase" },
  drizzle: {
    name: "Drizzle ORM",
    slug: "drizzle",
    url: "https://orm.drizzle.team",
  },
  neon: { name: "Neon", slug: "neon", url: "https://neon.tech" },
  sqlite: { name: "SQLite", slug: "sqlite", url: "https://www.sqlite.org" },
  mmkv: { name: "MMKV", slug: "mmkv" },

  // devops
  heroku: { name: "Heroku", slug: "heroku" },
  vercel: { name: "Vercel", slug: "vercel" },
  awsS3: { name: "AWS S3", slug: "aws-s3" },
  gcs: { name: "Google Cloud Storage", slug: "gcs" },
  cloudinary: { name: "Cloudinary", slug: "cloudinary" },
  aws: { name: "AWS", slug: "aws", url: "https://aws.amazon.com" },
  iis: { name: "IIS", slug: "iis" },
  docker: { name: "Docker", slug: "docker", url: "https://www.docker.com" },
  githubActions: {
    name: "GitHub Actions",
    slug: "github-actions",
    url: "https://github.com/features/actions",
  },

  // ai
  claudeCode: {
    name: "Claude Code",
    slug: "claude-code",
    url: "https://www.anthropic.com/claude-code",
  },
  llmApis: { name: "LLM APIs", slug: "llm-apis" },
  toolCalling: { name: "Tool calling", slug: "tool-calling" },
  radix: { name: "Radix UI", slug: "radix-ui", url: "https://www.radix-ui.com" },
  prisma: { name: "Prisma", slug: "prisma", url: "https://www.prisma.io" },
  agentSkills: { name: "Agent Skills", slug: "agent-skills" },

  // mobile & games
  flutter: { name: "Flutter", slug: "flutter", url: "https://flutter.dev" },
  dart: { name: "Dart", slug: "dart", url: "https://dart.dev" },
  unity: { name: "Unity", slug: "unity", url: "https://unity.com" },
} as const satisfies Record<string, Technology>;

export type TechKey = keyof typeof tech;

/** Helper to build Technology arrays from catalog keys. */
export const techList = (...keys: TechKey[]): Technology[] => keys.map((k) => tech[k]);
