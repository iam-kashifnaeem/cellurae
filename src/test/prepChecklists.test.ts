import { describe, it, expect } from "vitest";
import { prepChecklists, prepChecklistFor } from "@/data/prepChecklists";
import { collectionContent } from "@/data/collectionContent";

describe("service preparation checklists", () => {
  it("every published collection service has a checklist with bring and prepare items", () => {
    for (const c of collectionContent) {
      const checklist = prepChecklistFor(c.slug);
      expect(checklist.bring.length, `${c.slug} bring`).toBeGreaterThan(0);
      expect(checklist.prepare.length, `${c.slug} prepare`).toBeGreaterThan(0);
    }
  });

  it("covers the specialty services named in the service catalog", () => {
    for (const slug of ["dot-drug-testing", "non-dot-drug-testing", "dna-testing", "immigration-dna", "fingerprinting", "breath-alcohol-testing", "lab-collection", "hair-drug-testing", "i9-verification", "background-screening", "specialty-collection"]) {
      expect(prepChecklists[slug], slug).toBeDefined();
    }
  });

  it("DOT checklist references the federal custody-and-control process", () => {
    const dot = prepChecklistFor("dot-drug-testing");
    expect(dot.notes?.join(" ")).toContain("49 CFR Part 40");
  });

  it("I-9 checklist offers List A or List B plus List C and never mandates one document", () => {
    const i9 = prepChecklistFor("i9-verification");
    const text = [...i9.bring, ...i9.prepare].join(" ");
    expect(text).toContain("List A");
    expect(text).toContain("List B");
    expect(text).toContain("List C");
    expect(text).toContain("uscis.gov");
  });

  it("immigration DNA checklist separates petitioners from overseas applicants", () => {
    const imm = prepChecklistFor("immigration-dna");
    const text = [...imm.bring, ...imm.prepare].join(" ");
    expect(text).toContain("petitioner");
    expect(text).toContain("embassy");
  });

  it("unknown slugs fall back to a safe generic checklist", () => {
    const fallback = prepChecklistFor("no-such-service");
    expect(fallback.bring.length).toBeGreaterThan(0);
    expect(fallback.prepare.length).toBeGreaterThan(0);
  });
});
