import type { ComponentType } from "react";
import {
  Bot,
  Braces,
  Cable,
  Database,
  FileCode2,
  KeyRound,
  Layers,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { DiMsqlServer } from "react-icons/di";
import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiAngular,
  SiBetterauth,
  SiClaude,
  SiCloudinary,
  SiDart,
  SiDocker,
  SiDotnet,
  SiDrizzle,
  SiExcalidraw,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGithubactions,
  SiGooglecloud,
  SiHeroku,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPosthog,
  SiPostgresql,
  SiPrisma,
  SiRadixui,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiReactrouter,
  SiRedis,
  SiSocketdotio,
  SiSqlite,
  SiStripe,
  SiTailwindcss,
  SiTestinglibrary,
  SiTurborepo,
  SiTypescript,
  SiUnity,
  SiVercel,
  SiVite,
  SiVitest,
  SiZod,
} from "react-icons/si";
import { TbBrandCSharp, TbBrandPowershell } from "react-icons/tb";

type Mark = { Icon: ComponentType<{ className?: string }>; color?: string };

/**
 * Logo and brand colour per technology slug. No colour = the brand is black or
 * white, so the mark keeps the ink of the theme. Technologies without a public
 * logo get a neutral pictogram, never another product's mark.
 */
const MARKS: Record<string, Mark> = {
  typescript: { Icon: SiTypescript, color: "#3178c6" },
  react: { Icon: SiReact, color: "#23a5c9" },
  "react-native": { Icon: SiReact, color: "#23a5c9" },
  nextjs: { Icon: SiNextdotjs },
  tailwind: { Icon: SiTailwindcss, color: "#06b6d4" },
  "radix-ui": { Icon: SiRadixui },
  vite: { Icon: SiVite, color: "#8b7cff" },
  "react-router": { Icon: SiReactrouter, color: "#e0484d" },
  "tanstack-query": { Icon: SiReactquery, color: "#f0415d" },
  "react-hook-form": { Icon: SiReacthookform, color: "#ec5990" },
  angular: { Icon: SiAngular, color: "#dd0031" },
  nodejs: { Icon: SiNodedotjs, color: "#5fa04e" },
  express: { Icon: SiExpress },
  zod: { Icon: SiZod, color: "#4f83e0" },
  "better-auth": { Icon: SiBetterauth },
  stripe: { Icon: SiStripe, color: "#7a73ff" },
  socketio: { Icon: SiSocketdotio },
  java: { Icon: FaJava, color: "#e76f00" },
  csharp: { Icon: TbBrandCSharp, color: "#9b4f96" },
  dotnet: { Icon: SiDotnet, color: "#7c5cff" },
  "aspnet-mvc": { Icon: SiDotnet, color: "#7c5cff" },
  postgresql: { Icon: SiPostgresql, color: "#4f7fe8" },
  drizzle: { Icon: SiDrizzle, color: "#8fb82e" },
  prisma: { Icon: SiPrisma },
  mongodb: { Icon: SiMongodb, color: "#47a248" },
  mysql: { Icon: SiMysql, color: "#4479a1" },
  "sql-server": { Icon: DiMsqlServer, color: "#cc2927" },
  redis: { Icon: SiRedis, color: "#ff4438" },
  sqlite: { Icon: SiSqlite, color: "#3a92c8" },
  firebase: { Icon: SiFirebase, color: "#dd8b00" },
  "claude-code": { Icon: SiClaude, color: "#d97757" },
  vitest: { Icon: SiVitest, color: "#6e9f18" },
  "testing-library": { Icon: SiTestinglibrary, color: "#e33332" },
  vercel: { Icon: SiVercel },
  heroku: { Icon: SiHeroku, color: "#8a5fd0" },
  aws: { Icon: FaAws, color: "#e88b00" },
  "aws-s3": { Icon: FaAws, color: "#e88b00" },
  gcs: { Icon: SiGooglecloud, color: "#4285f4" },
  cloudinary: { Icon: SiCloudinary, color: "#5b74e8" },
  docker: { Icon: SiDocker, color: "#2496ed" },
  "github-actions": { Icon: SiGithubactions, color: "#2088ff" },
  expo: { Icon: SiExpo },
  nativewind: { Icon: SiTailwindcss, color: "#06b6d4" },
  flutter: { Icon: SiFlutter, color: "#2a9ddb" },
  dart: { Icon: SiDart, color: "#0f8fc4" },
  unity: { Icon: SiUnity },
  turborepo: { Icon: SiTurborepo, color: "#ff1e56" },
  posthog: { Icon: SiPosthog },
  powershell: { Icon: TbBrandPowershell, color: "#5391fe" },
  excalidraw: { Icon: SiExcalidraw, color: "#7b75e0" },
  // No public mark: neutral pictograms.
  authjs: { Icon: KeyRound },
  zustand: { Icon: Layers },
  websockets: { Icon: Cable },
  "rest-api": { Icon: Braces },
  vbnet: { Icon: FileCode2 },
  vba: { Icon: FileCode2 },
  neon: { Icon: Database },
  "oracle-erp": { Icon: Database },
  dexie: { Icon: Database },
  "agent-skills": { Icon: Sparkles },
  "llm-apis": { Icon: Bot },
  "tool-calling": { Icon: Wrench },
  playwright: { Icon: Wrench },
  iis: { Icon: Server },
  "power-automate": { Icon: Wrench },
  yjs: { Icon: Layers },
};

export const techColor = (slug: string): string | undefined => MARKS[slug]?.color;

/** Decorative: the technology's name is always written next to it. */
export const TechIcon = ({ slug, className }: { slug: string; className?: string }) => {
  const Icon = MARKS[slug]?.Icon ?? Wrench;
  return (
    <span aria-hidden className="contents">
      <Icon className={className} />
    </span>
  );
};
