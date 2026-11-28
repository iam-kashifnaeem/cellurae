import { describe, it, expect } from "vitest";
import { referencesFor } from "@/data/regulatoryReferences";

describe("official references", () => {
  it("DOT drug and breath alcohol services cite 49 CFR Part 40", () => {
    for (const slug of ["dot-drug-testing", "breath-alcohol-testing"]) {
      expect(referencesFor(slug).some(r => r.url.includes("part-40")), slug).toBe(true);
    }
  });
  it("all references link to https official sources", () => {
    for (const slug of ["drug-testing", "dna-testing", "fingerprinting", "lab-collection", "background-screening"]) {
      expect(referencesFor(slug).length, slug).toBeGreaterThan(0);
      for (const r of referencesFor(slug)) expect(r.url.startsWith("https://")).toBe(true);
    }
  });
});
