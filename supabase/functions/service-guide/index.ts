import { createClient } from "npm:@supabase/supabase-js@2";
import { createResponsesCall } from "../_shared/responses.ts";
import siteCatalog from "../_shared/serviceCatalog.json" with { type: "json" };

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-lovable-aig-run-id",
  "Access-Control-Expose-Headers": "X-Lovable-AIG-Run-ID",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const apiKey = Deno.env.get("LOVABLE_API_KEY");
  if (!apiKey) return json({ error: "The service guide is not configured yet." }, 500);

  let need = "";
  try { need = String((await req.json())?.need ?? "").trim(); } catch { /* handled below */ }
  if (need.length < 5 || need.length > 1500) return json({ error: "Please describe what you need in 5–1500 characters." }, 400);

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: services, error } = await db.from("collection_services").select("slug,name,description,status");
  if (error) return json({ error: "Services could not be loaded." }, 500);

  const status = new Map((services ?? []).map((s) => [s.slug, s.status]));
  const catalog = (siteCatalog as { category: string; page: string; services: { id: string; name: string; summary: string; page: string; activationSlug: string; keywords: string[] }[] }[]).map((c) =>
    `## ${c.category} (category page: ${c.page})\n` + c.services.map((s) => {
      const bookable = status.get(s.activationSlug) === "Active";
      return `- ${s.name} — ${s.summary} Page: ${s.page}. ${bookable ? "Book: /book?service=" + s.activationSlug : "Appointment request: /book?service=" + s.activationSlug}. Search terms: ${s.keywords.join(", ")}`;
    }).join("\n")).join("\n");

  const instructions = `You are the CELLURAE HEALTH service guide. CELLURAE HEALTH provides specimen collection and screening services in Washington (initially King and Pierce County). Hours: Monday–Saturday 8:00 AM–8:00 PM Pacific, Sunday closed.
Using ONLY the catalog below, recommend the 1–3 most relevant services for the visitor's need, explain briefly why each fits, and give clear next steps using the links shown. For employers mention /employers; government agencies /government; laboratories or TPAs /partners/laboratories.
Rules: never invent prices, locations, licenses, accreditations, turnaround times or test results. Never give medical, legal or immigration advice — say a qualified provider, the requesting agency or employer decides requirements. Do not claim CELLURAE analyzes specimens; collections go to authorized independent laboratories. Never ask for Social Security numbers, results or medical history. Answer from the catalog yourself — only suggest /contact when nothing fits. Be friendly and concise, always give the service page and the booking or request link. Keep it under 150 words, plain language, short markdown bullets.
Weight and wellness needs: when a visitor asks about weight loss, weight management, metabolism, nutrition or lifestyle support, or genetic/wellness DNA testing (including "DNA test for weight loss"), recognize these as CELLURAE offerings — recommend Weight Management DNA Testing from the catalog and the wellness pages (/wellness, /wellness/weight-management). Never say CELLURAE has no weight management offerings. When a service shows an appointment request link, call it an appointment request — never say an appointment is confirmed.

CATALOG:
${catalog}`;

  try {
    const call = createResponsesCall(req, { baseURL: "https://ai.gateway.lovable.dev/v1", apiKey, model: "openai/gpt-6-astra" }, [{ role: "user", content: need }], instructions);
    const text = await call.result.text;
    if (!text.trim()) return json({ error: "The guide couldn't answer that. Please contact our team." }, 502);
    return json({ answer: text });
  } catch (e) {
    const status = (e as { statusCode?: number })?.statusCode ?? 500;
    if (status === 402) return json({ error: "The service guide is temporarily unavailable. Please contact our team." }, 402);
    if (status === 429) return json({ error: "Too many requests right now. Please try again in a minute." }, 429);
    console.error("service-guide failed", e);
    return json({ error: "The service guide is unavailable right now. Please contact our team." }, status >= 400 && status < 600 ? status : 500);
  }
});
