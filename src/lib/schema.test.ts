import { describe, it, expect } from "vitest";
import {
  PERSON_ID,
  WEBSITE_ID,
  personSchema,
  websiteSchema,
  profilePageSchema,
  collectionPageSchema,
  creativeWorkSchema,
  breadcrumbSchema,
  sectionPageSchema,
} from "@/lib/schema";
import { sections } from "@/data/sections";
import { sectionMetadata } from "@/lib/sectionCopy";
import { siteConfig } from "@/data/site";
import { credentials, earnedCredentials } from "@/data/credentials";

/** `JSON.stringify` drops undefined values silently, so a bad optional shows up
 * as a missing property rather than an error. Round-trip to assert on what a
 * crawler would actually receive. */
const emitted = (schema: object): Record<string, unknown> =>
  JSON.parse(JSON.stringify(schema)) as Record<string, unknown>;

describe("entity graph", () => {
  it("anchors Person and WebSite at stable, distinct @ids", () => {
    expect(PERSON_ID).not.toBe(WEBSITE_ID);
    expect(personSchema("es", "d")["@id"]).toBe(PERSON_ID);
    expect(websiteSchema("es", "d")["@id"]).toBe(WEBSITE_ID);
  });

  it("references the Person by @id from every page schema, never by a copy", () => {
    expect(profilePageSchema("es", "n", "d").mainEntity).toEqual({ "@id": PERSON_ID });
    expect(collectionPageSchema("es", []).about).toEqual({
      "@id": PERSON_ID,
    });
    expect(
      creativeWorkSchema("es", { slug: "a", title: "A", description: "d", keywords: [] }).author,
    ).toEqual({ "@id": PERSON_ID });
  });

  it("scopes page schemas to the WebSite", () => {
    expect(profilePageSchema("en", "n", "d").isPartOf).toEqual({ "@id": WEBSITE_ID });
  });
});

describe("personSchema", () => {
  it("localizes the job title", () => {
    expect(personSchema("en", "d").jobTitle).not.toBe(personSchema("es", "d").jobTitle);
  });

  it("claims only earned credentials, never ones still in progress", () => {
    const creds = personSchema("en", "d").hasCredential;
    expect(creds).toHaveLength(earnedCredentials.length);
    for (const c of creds) expect(c["@type"]).toBe("EducationalOccupationalCredential");
    const names = creds.map((c) => c.name);
    for (const c of credentials.filter((x) => x.status !== "earned")) {
      expect(names).not.toContain(c.title.en);
    }
  });

  it("dedupes schools — two degrees at one university is one alumniOf", () => {
    const names = personSchema("es", "d").alumniOf.map((a) => a.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("drops unset socials instead of emitting nulls into sameAs", () => {
    for (const url of personSchema("es", "d").sameAs) expect(url).toBeTruthy();
  });

  it("points mainEntityOfPage at the locale home", () => {
    expect(personSchema("en", "d").mainEntityOfPage).toBe(`${siteConfig.url}/en`);
  });
});

describe("creativeWorkSchema", () => {
  it("omits optional fields rather than emitting undefined", () => {
    const output = emitted(
      creativeWorkSchema("es", { slug: "a", title: "A", description: "d", keywords: ["x"] }),
    );
    expect("datePublished" in output).toBe(false);
    expect("sameAs" in output).toBe(false);
    expect("codeRepository" in output).toBe(false);
  });

  it("includes optional fields when supplied", () => {
    const output = emitted(
      creativeWorkSchema("es", {
        slug: "a",
        title: "A",
        description: "d",
        keywords: ["x", "y"],
        datePublished: "2025-03",
        liveUrl: "https://live.test",
        repoUrl: "https://github.com/x/y",
      }),
    );
    expect(output.datePublished).toBe("2025-03");
    expect(output.keywords).toBe("x, y");
    expect(output.sameAs).toBe("https://live.test");
  });
});

describe("creativeWorkSchema type", () => {
  const work = { slug: "a", title: "A", description: "d", keywords: [] };

  it("is SoftwareSourceCode only with a repository, the one type that has codeRepository", () => {
    expect(creativeWorkSchema("en", work)["@type"]).toBe("CreativeWork");
    expect(creativeWorkSchema("en", { ...work, repoUrl: "https://github.com/x/y" })["@type"]).toBe(
      "SoftwareSourceCode",
    );
  });
});

describe("sectionPageSchema", () => {
  it("says the same as the page's metadata", () => {
    for (const { key } of sections) {
      const schema = sectionPageSchema("en", key);
      const meta = sectionMetadata(key, "en");
      expect(schema.name).toBe(meta.title);
      expect(schema.description).toBe(meta.description);
      expect(schema.url).toBe(meta.alternates?.canonical);
    }
  });
});

describe("breadcrumbSchema", () => {
  it("numbers positions from 1 and resolves each crumb to an absolute URL", () => {
    const items = breadcrumbSchema("es", [
      { name: "Ricardo Tapia", path: "" },
      { name: "Work", path: "/projects" },
    ]).itemListElement;

    expect(items.map((i) => i.position)).toEqual([1, 2]);
    expect(items[0]?.item).toBe(`${siteConfig.url}/es`);
    expect(items[1]?.item).toBe(`${siteConfig.url}/es/proyectos`);
  });
});

describe("collectionPageSchema", () => {
  it("reports numberOfItems consistently with the list it emits", () => {
    const schema = collectionPageSchema(
      "en",
      ["a", "b", "c"].map((slug) => ({ slug, name: slug.toUpperCase() })),
    );
    expect(schema.mainEntity.numberOfItems).toBe(schema.mainEntity.itemListElement.length);
    expect(schema.mainEntity.itemListElement[2]?.url).toBe(`${siteConfig.url}/en/projects/c`);
  });
});
