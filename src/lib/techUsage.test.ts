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
});
