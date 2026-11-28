// Confirmed operating hours: Monday–Saturday 8:00 AM–8:00 PM Pacific, Sunday closed.
export const BUSINESS_HOURS = {
  timezone: "America/Los_Angeles",
  openMinutes: 8 * 60,
  closeMinutes: 20 * 60,
  openDays: [1, 2, 3, 4, 5, 6], // 0 = Sunday
} as const;

export const HOURS_LINES = ["Monday–Saturday: 8:00 AM–8:00 PM Pacific", "Sunday: Closed"];
export const SERVICE_AREA = "Washington — serving King County and Pierce County";

/** Day of week for a YYYY-MM-DD date string (calendar date, timezone independent). */
export function dayOfWeek(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function isOpenDay(date: string): boolean {
  return (BUSINESS_HOURS.openDays as readonly number[]).includes(dayOfWeek(date));
}

/** Start times where an appointment of `duration` minutes ends by closing. */
export function timeSlots(duration = 30, buffer = 10): string[] {
  const step = Math.max(5, duration + Math.max(0, buffer));
  const slots: string[] = [];
  for (let t = BUSINESS_HOURS.openMinutes; t + duration <= BUSINESS_HOURS.closeMinutes; t += step) {
    slots.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
  }
  return slots;
}

export function isWithinHours(date: string, time: string, duration = 30): boolean {
  if (!isOpenDay(date)) return false;
  const [h, m] = time.split(":").map(Number);
  const start = h * 60 + m;
  return start >= BUSINESS_HOURS.openMinutes && start + duration <= BUSINESS_HOURS.closeMinutes;
}

export function formatTime(t: string): string {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}
