import { describe, expect, it } from "vitest";
import { getProjectBySlug } from "@/data/projects";
import { techUsage } from "@/lib/techUsage";

describe("techUsage", () => {
  it("lists only projects that declare the technology", () => {
    const { projects } = techUsage("redis", "en");
    expect(projects.map((p) => p.slug)).toContain("cafe-combate");
    for (const { slug } of projects) {
      expect(getProjectBySlug(slug)?.technologies.some((t) => t.slug === "redis")).toBe(true);
    }
  });

  it("lists the companies behind a technology no project shows", () => {
    expect(techUsage("struts", "en")).toEqual({ projects: [], companies: ["SID Enterprise"] });
  });

  it("claims nothing for an unknown technology", () => {
    expect(techUsage("nope", "en")).toEqual({ projects: [], companies: [] });
  });

  it("shows the shared React stack on every PibyteLabs and CorpFiscal app platform", () => {
    const shared = [
      "react",
      "typescript",
      "vite",
      "tailwind",
      "react-router",
      "tanstack-query",
      "zustand",
      "react-hook-form",
      "zod",
    ];
    for (const slug of shared) {
      const { projects, companies } = techUsage(slug, "en");
      expect(
        projects.map((p) => p.slug),
        slug,
      ).toEqual(expect.arrayContaining(["facturalandia", "corporativo-fiscal", "cafe-combate"]));
      expect(companies, slug).toEqual(expect.arrayContaining(["CorpFiscal", "PibyteLabs"]));
    }
  });

  it("credits a company with what its projects use", () => {
    expect(techUsage("backblaze", "en").companies).toEqual(["PibyteLabs"]);
  });

  it("counts 1Password as part of the stack: the repos inject their secrets with it", () => {
    const { projects, companies } = techUsage("1password", "en");
    expect(projects.map((p) => p.slug)).toContain("facturalandia");
    expect(companies).toEqual(["CorpFiscal", "PibyteLabs"]);
  });
});
