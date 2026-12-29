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
  vite: { name: "Vite", slug: "vite", url: "https://vite.dev" },
  expo: { name: "Expo", slug: "expo", url: "https://expo.dev" },
  posthog: { name: "PostHog", slug: "posthog", url: "https://posthog.com" },
  excalidraw: { name: "Excalidraw", slug: "excalidraw", url: "https://excalidraw.com" },
  yjs: { name: "Yjs", slug: "yjs", url: "https://yjs.dev" },
  powerAutomate: {
    name: "Power Automate",
    slug: "power-automate",
    url: "https://www.microsoft.com/power-platform/products/power-automate",
  },
  powershell: {
    name: "PowerShell",
    slug: "powershell",
    url: "https://learn.microsoft.com/powershell/",
  },
  vitest: { name: "Vitest", slug: "vitest", url: "https://vitest.dev" },
  jest: { name: "Jest", slug: "jest", url: "https://jestjs.io" },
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
    url: "https://turborepo.dev",
  },

  // backend
  node: { name: "Node.js", slug: "nodejs", url: "https://nodejs.org" },
  express: { name: "Express", slug: "express", url: "https://expressjs.com" },
  authjs: { name: "Auth.js", slug: "authjs", url: "https://authjs.dev" },
  socketio: { name: "Socket.io", slug: "socketio", url: "https://socket.io" },
  stripe: { name: "Stripe", slug: "stripe", url: "https://stripe.com" },
  paypal: { name: "PayPal", slug: "paypal", url: "https://www.paypal.com" },
  facturapi: { name: "Facturapi", slug: "facturapi", url: "https://www.facturapi.io" },
  resend: { name: "Resend", slug: "resend", url: "https://resend.com" },
  betterAuth: {
    name: "Better Auth",
    slug: "better-auth",
    url: "https://www.better-auth.com",
  },
  reactRouter: { name: "React Router", slug: "react-router", url: "https://reactrouter.com" },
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
  csharp: { name: "C#", slug: "csharp", url: "https://learn.microsoft.com/dotnet/csharp/" },
  dotnet: {
    name: ".NET Framework",
    slug: "dotnet",
    url: "https://dotnet.microsoft.com/download/dotnet-framework",
  },
  java: { name: "Java", slug: "java", url: "https://www.java.com" },
  struts: { name: "Struts", slug: "struts", url: "https://struts.apache.org" },
  vbnet: { name: "VB.NET", slug: "vbnet", url: "https://learn.microsoft.com/dotnet/visual-basic/" },
  vba: { name: "VBA", slug: "vba", url: "https://learn.microsoft.com/office/vba/api/overview/" },
  aspnet: {
    name: "ASP.NET MVC",
    slug: "aspnet-mvc",
    url: "https://dotnet.microsoft.com/apps/aspnet/mvc",
  },
  restApi: {
    name: "REST API",
    slug: "rest-api",
    url: "https://developer.mozilla.org/docs/Glossary/REST",
  },
  websockets: {
    name: "WebSockets",
    slug: "websockets",
    url: "https://developer.mozilla.org/docs/Web/API/WebSockets_API",
  },
  iot: { name: "IoT", slug: "iot", url: "https://en.wikipedia.org/wiki/Internet_of_things" },

  // database
  mongoose: { name: "Mongoose", slug: "mongoose", url: "https://mongoosejs.com" },
  postgres: { name: "PostgreSQL", slug: "postgresql", url: "https://www.postgresql.org" },
  redis: { name: "Redis", slug: "redis", url: "https://redis.io" },
  mongodb: { name: "MongoDB", slug: "mongodb", url: "https://www.mongodb.com" },
  mysql: { name: "MySQL", slug: "mysql", url: "https://www.mysql.com" },
  sqlServer: {
    name: "SQL Server",
    slug: "sql-server",
    url: "https://www.microsoft.com/sql-server",
  },
  oracleErp: {
    name: "Oracle EBS",
    slug: "oracle-erp",
    url: "https://www.oracle.com/applications/ebusiness/",
  },
  dexie: { name: "Dexie", slug: "dexie", url: "https://dexie.org" },
  firebase: { name: "Firebase", slug: "firebase", url: "https://firebase.google.com" },
  drizzle: {
    name: "Drizzle ORM",
    slug: "drizzle",
    url: "https://orm.drizzle.team",
  },
  neon: { name: "Neon", slug: "neon", url: "https://neon.com" },
  sqlite: { name: "SQLite", slug: "sqlite", url: "https://www.sqlite.org" },
  mmkv: { name: "MMKV", slug: "mmkv", url: "https://github.com/margelo/react-native-mmkv" },

  // devops
  onePassword: { name: "1Password", slug: "1password", url: "https://1password.com" },
  backblaze: {
    name: "Backblaze B2",
    slug: "backblaze",
    url: "https://www.backblaze.com/cloud-storage",
  },
  sentry: { name: "Sentry", slug: "sentry", url: "https://sentry.io" },
  heroku: { name: "Heroku", slug: "heroku", url: "https://www.heroku.com" },
  vercel: { name: "Vercel", slug: "vercel", url: "https://vercel.com" },
  awsS3: { name: "AWS S3", slug: "aws-s3", url: "https://aws.amazon.com/s3/" },
  gcs: { name: "Google Cloud Storage", slug: "gcs", url: "https://cloud.google.com/storage" },
  cloudinary: { name: "Cloudinary", slug: "cloudinary", url: "https://cloudinary.com" },
  aws: { name: "AWS", slug: "aws", url: "https://aws.amazon.com" },
  iis: { name: "IIS", slug: "iis", url: "https://www.iis.net" },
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
    url: "https://claude.com/product/claude-code",
  },
  claudeDesktop: {
    name: "Claude Desktop",
    slug: "claude-desktop",
    url: "https://claude.com/download",
  },
  chatgpt: { name: "ChatGPT", slug: "chatgpt", url: "https://chatgpt.com" },
  gemini: { name: "Gemini", slug: "gemini", url: "https://gemini.google.com" },
  kimi: { name: "Kimi", slug: "kimi", url: "https://www.kimi.com" },
  kimiCode: { name: "Kimi Code CLI", slug: "kimi-code", url: "https://www.kimi.com/code" },
  minimax: { name: "MiniMax", slug: "minimax", url: "https://www.minimax.io" },
  windsurf: { name: "Windsurf", slug: "windsurf", url: "https://windsurf.com" },
  orca: { name: "Orca", slug: "orca", url: "https://github.com/stablyai/orca" },
  llmApis: {
    name: "LLM APIs",
    slug: "llm-apis",
    url: "https://platform.claude.com/docs/en/api/overview",
  },
  toolCalling: {
    name: "Tool calling",
    slug: "tool-calling",
    url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview",
  },
  radix: { name: "Radix UI", slug: "radix-ui", url: "https://www.radix-ui.com" },
  prisma: { name: "Prisma", slug: "prisma", url: "https://www.prisma.io" },
  agentSkills: { name: "Agent Skills", slug: "agent-skills", url: "https://agentskills.io" },

  // daily tools
  obsidian: { name: "Obsidian", slug: "obsidian", url: "https://obsidian.md" },
  zen: { name: "Zen Browser", slug: "zen-browser", url: "https://zen-browser.app" },
  herdr: { name: "Herdr", slug: "herdr", url: "https://herdr.dev" },
  raycast: { name: "Raycast", slug: "raycast", url: "https://www.raycast.com" },
  rectangle: { name: "Rectangle", slug: "rectangle", url: "https://rectangleapp.com" },

  // mobile & games
  flutter: { name: "Flutter", slug: "flutter", url: "https://flutter.dev" },
  dart: { name: "Dart", slug: "dart", url: "https://dart.dev" },
  unity: { name: "Unity", slug: "unity", url: "https://unity.com" },
} as const satisfies Record<string, Technology>;

export type TechKey = keyof typeof tech;

/** Helper to build Technology arrays from catalog keys. */
export const techList = (...keys: TechKey[]): Technology[] => keys.map((k) => tech[k]);
