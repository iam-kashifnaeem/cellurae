import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200).transform(v => v.toLowerCase()),
  phone: z.string().trim().min(3).max(50),
});
export const leadSchema = contactSchema.extend({
  goal: z.string().trim().min(1).max(5000),
  source: z.string().max(100),
  interest_type: z.enum(["Community", "Consultation", "Products", "Coaching", "Laboratory", "Advanced Wellness", "Integrative Wellness", "Nutrition", "Hormonal Education", "General", "Wellness & Longevity", "Weight Management", "Digital Products"]),
});

/**
 * GoHighLevel inbound webhook (Automation → Workflow → trigger "Inbound Webhook").
 * Set VITE_GHL_WEBHOOK_URL in AI Studio / .env. Every site form posts here.
 */
const GHL_WEBHOOK_URL = (import.meta.env.VITE_GHL_WEBHOOK_URL as string | undefined)?.trim() ?? "";

function splitName(full: string) {
  const parts = full.trim().split(/\s+/);
  return { first_name: parts[0] ?? "", last_name: parts.slice(1).join(" ") };
}

/** Sends one form submission to GoHighLevel. Keep the same key when retrying a failed request. */
export async function saveInquiry(payload: Record<string, unknown>, submissionKey: string) {
  // Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
  if (typeof payload.website === "string" && payload.website.trim()) return submissionKey;
  if (!GHL_WEBHOOK_URL) {
    console.error("VITE_GHL_WEBHOOK_URL is not set");
    throw new Error("Our form is temporarily unavailable. Please call or email us.");
  }

  const { website: _hp, details, ...rest } = payload as Record<string, unknown> & { details?: Record<string, unknown> };
  const body = {
    ...rest,
    ...splitName(String(payload.name ?? "")),
    ...(details ?? {}),
    form: String(payload.kind ?? "lead"),
    submission_key: submissionKey,
    source_path: window.location.pathname,
    page_url: window.location.href,
    submitted_at: new Date().toISOString(),
  };

  let res: Response;
  try {
    res = await fetch(GHL_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch (e) {
    console.error("Inquiry submission failed", e);
    throw new Error("Your inquiry could not be sent. Please check your connection and try again.");
  }
  if (!res.ok) {
    console.error("Inquiry submission failed", res.status);
    throw new Error("Your inquiry could not be sent. Please try again.");
  }
  return submissionKey;
}
