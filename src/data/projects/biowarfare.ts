import type { Project } from "@/types";
import { same } from "@/lib/localize";
import { techList } from "../technologies";

export const biowarfare: Project = {
  id: "11111111-0000-0000-0000-000000000016",
  slug: "biowarfare",
  title: same("BioWarfare"),
  tagline: {
    es: "FPS de survival horror en Unity 6: cinco zonas infectadas, aliados, oleadas de enemigos y una tabla de clasificación global en Firestore.",
    en: "Survival-horror FPS in Unity 6: five infected zones, allies, enemy waves and a global Firestore leaderboard.",
  },
  status: "production",
  visibility: "private",
  category: "game",
  // The repo bundles paid Asset Store content, so it stays private: no links.
  noLinkReason: "licensedAssets",
  thumbnail: "/images/projects/biowarfare/cover.png",
  // thumbnailReady: flip once the key art is in public/images/projects/biowarfare/.
  // gallery: ["/images/projects/biowarfare/gallery/01.png"] (add screenshots here).
  links: [],
  startDate: "2025-08", // TODO confirm
  launchDate: "2025-11",
  tags: ["game", "fps", "survival-horror", "unity", "csharp", "firebase", "leaderboard"],
  technologies: techList("unity", "csharp", "firebase"),
};
