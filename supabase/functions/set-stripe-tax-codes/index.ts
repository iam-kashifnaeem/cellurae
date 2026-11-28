import { type StripeEnv, createStripeClient } from "../_shared/stripe.ts";

// One-time setup function. Call via supabase.functions.invoke("set-stripe-tax-codes", { body: { environment: "sandbox" } })
// Sets txcd_10000000 (general digital goods) on every CelluRae product so managed_payments tax compliance works.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const TAX_CODE = "txcd_10000000"; // General digital goods (downloadable PDFs)

const PRICE_LOOKUP_KEYS = [
  "guide_metabolic_reset_onetime",
  "guide_hormonal_balance_onetime",
  "guide_energy_vitality_onetime",
  "guide_sacred_alchemy_onetime",
  "bundle_reset_duo_onetime",
  "bundle_feminine_balance_onetime",
  "bundle_complete_alchemy_onetime",
  "bundle_sacred_quartet_onetime",
  "community_monthly",
  "community_annual",
];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const env: StripeEnv = body.environment === "live" ? "live" : "sandbox";
    const stripe = createStripeClient(env);

    const updated: string[] = [];
    const seen = new Set<string>();

    for (const key of PRICE_LOOKUP_KEYS) {
      const prices = await stripe.prices.list({ lookup_keys: [key], limit: 1 });
      if (!prices.data.length) continue;
      const productId = typeof prices.data[0].product === "string"
        ? prices.data[0].product
        : prices.data[0].product?.id;
      if (!productId || seen.has(productId)) continue;
      seen.add(productId);
      await stripe.products.update(productId, { tax_code: TAX_CODE });
      updated.push(`${key} -> ${productId}`);
    }

    return new Response(JSON.stringify({ ok: true, environment: env, updated }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("set-stripe-tax-codes error:", e);
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
