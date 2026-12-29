import { existsSync } from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { sections } from "@/data/sections";
import { siteNav } from "@/data/nav";
import es from "../../messages/es.json";
import en from "../../messages/en.json";

describe("section table", () => {
  it.each(sections)("$href has a page and a label in every language", ({ href, key }) => {
    const page = path.join(process.cwd(), "src", "app", "[locale]", href, "page.tsx");
    expect(existsSync(page)).toBe(true);
    expect(es.nav[key]).toBeTruthy();
    expect(en.nav[key]).toBeTruthy();
  });

  it("puts every section in the navigation, in table order", () => {
    expect([...siteNav.primary, ...siteNav.secondary]).toEqual(sections);
  });
});
