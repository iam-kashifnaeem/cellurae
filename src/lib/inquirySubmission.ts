import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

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

/** One storage operation per submit. Keep the same key when retrying a failed request. */
export async function saveInquiry(payload: Record<string, unknown>, submissionKey: string) {
  const { data, error } = await supabase.functions.invoke("submit-website-inquiry", {
    body: { ...payload, submission_key: submissionKey, source_path: window.location.pathname },
  });
  if (error || !data?.saved) {
    let message = data?.error as string | undefined;
    const ctx = (error as { context?: Response } | null)?.context;
    if (!message && ctx && typeof ctx.json === "function") { try { message = (await ctx.json())?.error; } catch { /* keep generic */ } }
    console.error("Inquiry submission failed", ctx?.status ?? "");
    throw new Error(message ?? "Your inquiry could not be saved. Please try again.");
  }
  return data.id as string;
}