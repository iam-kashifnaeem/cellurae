import { describe, it, expect } from "vitest";
import { isOpenDay, isWithinHours, timeSlots } from "@/lib/businessHours";

describe("business hours", () => {
  it("is closed on Sunday", () => {
    expect(isOpenDay("2026-11-08")).toBe(false); // Sunday
  });
  it("is open Monday through Saturday", () => {
    expect(isOpenDay("2026-11-09")).toBe(true); // Monday
    expect(isOpenDay("2026-11-14")).toBe(true); // Saturday
  });
  it("rejects times before 8 AM and appointments ending after 8 PM", () => {
    expect(isWithinHours("2026-11-09", "07:30")).toBe(false);
    expect(isWithinHours("2026-11-09", "19:45", 30)).toBe(false);
    expect(isWithinHours("2026-11-09", "08:00")).toBe(true);
  });
  it("generates slots starting at 8 AM that finish by 8 PM", () => {
    const s = timeSlots(30, 10);
    expect(s[0]).toBe("08:00");
    expect(s.at(-1)! <= "19:30").toBe(true);
  });
});
