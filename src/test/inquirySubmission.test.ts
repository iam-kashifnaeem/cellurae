import { describe, expect, it } from "vitest";
import { contactSchema, leadSchema } from "@/lib/inquirySubmission";

describe("inquiry validation", () => {
  const contact = { name: "Test Visitor", email: "Visitor@example.com", phone: "5550101234" };
  it("validates and normalizes contact details before submission", () => {
    expect(contactSchema.parse(contact).email).toBe("visitor@example.com");
    expect(contactSchema.safeParse({ ...contact, email: "invalid" }).success).toBe(false);
  });
  it("rejects missing customer details", () => {
    expect(contactSchema.safeParse({ ...contact, name: "  " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...contact, phone: "" }).success).toBe(false);
  });
  it("preserves the requested lead category and rejects unknown categories", () => {
    const lead = { ...contact, goal: "General inquiry", source: "contact", interest_type: "Weight Management" };
    expect(leadSchema.parse(lead).interest_type).toBe("Weight Management");
    expect(leadSchema.safeParse({ ...lead, interest_type: "unknown" }).success).toBe(false);
  });
});