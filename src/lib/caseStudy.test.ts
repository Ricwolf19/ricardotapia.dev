import { describe, it, expect, vi } from "vitest";
import type { Project } from "@/types";
import { projectSlugs, projects } from "@/data/projects";
import { getCaseStudy, type CaseStudy } from "@/lib/caseStudy";

// Two catalog entries bent into states the real data does not have today.
vi.mock("@/data/projects/chachitos", async (original) => {
  const { chachitos } = await original<{ chachitos: Project }>();
  return { chachitos: { ...chachitos, status: "internal" } };
});
vi.mock("@/data/projects/danny-cuevas", async (original) => {
  const { dannyCuevas } = await original<{ dannyCuevas: Project }>();
  const text = (s: string) => ({ es: `${s} es`, en: `${s} en` });
  const app = (slug: string, isPublic?: boolean) => ({
    slug,
    name: text(slug),
    description: text(slug),
    features: [text("feature")],
    public: isPublic,
  });
  const project: Project = {
    ...dannyCuevas,
    thumbnailReady: true,
    links: [
      { label: text("live"), url: "https://live.test", type: "live" },
      { label: text("admin"), url: "https://admin.test", type: "admin" },
      { label: text("hidden"), url: "https://hidden.test", type: "live", public: false },
    ],
    apps: [app("open", true), app("closed", false), app("unmarked")],
    contribution: { role: text("role"), period: "2024", highlights: [text("a"), text("b")] },
  };
  return { dannyCuevas: project };
});

const load = async (slug: string, locale: string): Promise<CaseStudy> => {
  const study = await getCaseStudy(slug, locale);
  if (!study) throw new Error(`no case study for ${slug}`);
  return study;
};

describe("getCaseStudy", () => {
  it("has no page for an unknown or internal project", async () => {
    expect(await getCaseStudy("does-not-exist", "es")).toBeNull();
    expect(await getCaseStudy("chachitos", "es")).toBeNull();
  });

  it("walks every page through next, in catalog order, skipping internal projects", async () => {
    const walked: string[] = [];
    let slug = projectSlugs[0];
    while (slug) {
      const study: CaseStudy = await load(slug, "es");
      expect(study.prev?.slug).toBe(walked.at(-1));
      walked.push(slug);
      slug = study.next?.slug;
    }
    expect(walked).toEqual(projectSlugs);
    expect(walked).not.toContain("chachitos");
  });

  it("never lists a private link or app as public, nor drops one", async () => {
    const study = await load("danny-cuevas", "en");
    expect(study.publicLinks).toEqual([{ label: "live en", url: "https://live.test" }]);
    expect(study.privateLinks.map((l) => l.url)).toEqual([
      "https://admin.test",
      "https://hidden.test",
    ]);
    expect(study.publicApps.map((a) => a.slug)).toEqual(["open"]);
    expect(study.privateApps.map((a) => a.slug)).toEqual(["closed", "unmarked"]);
    expect(study.liveUrl).toBe("https://live.test");
  });

  it("exposes no public URL for a login-gated client app", async () => {
    const study = await load("corporativo-fiscal", "es");
    expect(study.liveUrl).toBeUndefined();
    expect(study.publicLinks).toEqual([]);
    expect(study.publicApps).toEqual([]);
  });

  it("localizes the contribution and offers the cover only once it is ready", async () => {
    const study = await load("danny-cuevas", "en");
    expect(study.contribution).toEqual({
      role: "role en",
      period: "2024",
      highlights: ["a en", "b en"],
    });
    expect(study.cover).toBe("/images/projects/danny-cuevas/cover.jpg");
    const plain = projects.find((p) => !p.thumbnailReady && p.status !== "internal");
    if (plain) expect((await load(plain.slug, "en")).cover).toBeUndefined();
  });

  it.each(projectSlugs)("%s reads as English in English", async (slug) => {
    const [en, es] = [await load(slug, "en"), await load(slug, "es")];
    expect(en.content.locale).toBe("en");
    expect(en.content.body).not.toBe(es.content.body);
    expect(en.tagline).not.toBe(es.tagline);
    const text = [
      en.tagline,
      ...[...en.publicLinks, ...en.privateLinks].map((l) => l.label),
      ...[...en.publicApps, ...en.privateApps]
        .filter((a) => a.slug !== "visionfiscal") // "Visión Fiscal" is a product name.
        .flatMap((a) => [a.name, a.description, ...a.features]),
    ];
    // Accents are the cheap tell of Spanish that slipped through `same()`.
    for (const s of text) expect(s).not.toMatch(/[áéíóúñ¿¡]/i);
  });
});
