import { describe, it, expect } from "vitest";
import { workProjects } from "@/data/projects";
import { sections } from "@/data/sections";
import {
  charsPerLine,
  COLUMN_WIDTH,
  fitChips,
  FULL_WIDTH,
  headingSize,
  lineCount,
  MONO_GLYPH,
  truncate,
} from "@/lib/og";
import { pageCard, projectCard } from "@/lib/og-pages";

/**
 * Satori silently draws past the canvas edge instead of wrapping or shrinking,
 * so a tagline that is merely "a bit long" is invisible in the build and broken
 * in the shared preview. These clamps are the only thing preventing that.
 */
describe("truncate", () => {
  it("leaves text that already fits untouched", () => {
    expect(truncate("short", 20)).toBe("short");
  });

  it("returns text of exactly the limit untouched (boundary)", () => {
    expect(truncate("abcde", 5)).toBe("abcde");
  });

  it("cuts on a word boundary and marks the cut", () => {
    const result = truncate("the quick brown fox jumps", 16);
    expect(result.endsWith("…")).toBe(true);
    expect(result).not.toContain("fo…");
  });

  it("hard-cuts when a single word is longer than the limit", () => {
    // No space to break on, so it must still be bounded rather than overflow.
    const result = truncate("supercalifragilistic", 10);
    expect(result).toBe("supercalif…");
  });

  it("never leaves a space before the ellipsis", () => {
    expect(truncate("hello world again", 12)).not.toContain(" …");
  });
});

describe("lineCount", () => {
  it("breaks between words, never inside one", () => {
    expect(lineCount("aaaa bbbb cccc", 9)).toBe(2);
    expect(lineCount("aaaa bbbb cccc", 14)).toBe(1);
  });
});

describe("headingSize", () => {
  it.each([COLUMN_WIDTH, FULL_WIDTH])("never grows with a longer title (width %i)", (width) => {
    const sizes = ["Metri", "Corporativo Fiscal", "Honeywell: plataforma interna de planta"].map(
      (t) => headingSize(t, width),
    );
    expect(sizes).toEqual([...sizes].sort((a, b) => b - a));
  });

  /** A word wider than its column runs under the image beside it. */
  it("keeps every word of every real title inside its column", () => {
    for (const locale of ["es", "en"]) {
      const titles = [
        ...sections.map((s) => pageCard(s.key, locale).title),
        ...workProjects.map((p) => projectCard(p, locale).title),
      ];
      for (const title of titles) {
        const perLine = charsPerLine(
          headingSize(title, COLUMN_WIDTH),
          MONO_GLYPH - 0.03,
          COLUMN_WIDTH,
        );
        for (const word of title.split(" ")) expect(word.length).toBeLessThanOrEqual(perLine);
        expect(lineCount(title, perLine)).toBeLessThanOrEqual(3);
      }
    }
  });
});

describe("fitChips", () => {
  it("keeps short chips in order", () => {
    expect(fitChips(["React", "Node.js"], COLUMN_WIDTH)).toEqual(["React", "Node.js"]);
  });

  it("never shows more than five", () => {
    expect(fitChips(["a", "b", "c", "d", "e", "f", "g"], FULL_WIDTH)).toHaveLength(5);
  });

  it("drops the chips that would run past the column", () => {
    const long = ["Honeywell Intelligrated", "Corporativo Fiscal Nacional", "PibyteLabs", "SID"];
    const kept = fitChips(long, COLUMN_WIDTH);
    expect(kept.length).toBeLessThan(long.length);
    expect(kept).toEqual(long.slice(0, kept.length));
  });
});
