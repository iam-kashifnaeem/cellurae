import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { serviceCategories, allCatalogServices, bookingHref } from "@/data/serviceCatalog";

describe("service catalog", () => {
  it("has exactly the six customer-facing categories", () => {
    expect(serviceCategories.map(c => c.name)).toEqual(["Drug & Alcohol Testing", "Lab & Mobile Services", "DNA Testing", "Fingerprinting & Background Screening", "Specialty Testing", "Weight Management & Wellness"]);
  });
  it("uses unique service IDs", () => {
    const ids = allCatalogServices.map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("specialty testing lives at /services/specialty-testing", () => {
    expect(serviceCategories.find(c => c.id === "specialty")?.path).toBe("/services/specialty-testing");
  });
  it("falls back to the appointment request form until a GoHighLevel link is assigned", () => {
    const s = allCatalogServices[0];
    expect(bookingHref({ ...s, ghlBookingUrl: "" })).toBe(`/book?service=${s.activationSlug}&item=${s.id}`);
    expect(bookingHref({ ...s, ghlBookingUrl: "https://example.com/cal" })).toBe("https://example.com/cal");
  });
  it("AI guide catalog copy is in sync", () => {
    const json = JSON.parse(readFileSync("supabase/functions/_shared/serviceCatalog.json", "utf8"));
    expect(json.flatMap((c: { services: { id: string }[] }) => c.services.map(s => s.id))).toEqual(allCatalogServices.map(s => s.id));
  });
});
