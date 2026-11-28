// Creates (or updates) a Stripe Product + Price for a digital_products row
// in BOTH sandbox and live (when live keys exist), then writes the lookup_key
// back to digital_products.stripe_price_id.
//
// The lookup_key is deterministic: `cellurae_<slug-with-underscores>`.
// Same lookup_key works in sandbox and live, so we can swap envs freely.
//
// Anyone with a valid Supabase auth token who is admin can call this.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { type StripeEnv, createStripeClient } from "../_shared/stripe.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

function lookupKeyFor(slug: string): string {
  // Stripe lookup keys must be <=200 chars, alphanumeric + _-.
  const safe = slug.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  return `cellurae_${safe || "product"}`;
}

async function syncOneEnv(opts: {
  env: StripeEnv;
  productKey: string;
  productName: string;
  productDescription: string | null;
  amountCents: number;
  lookupKey: string;
}): Promise<{ env: StripeEnv; lookupKey: string; priceId: string; productId: string }> {
  const stripe = createStripeClient(opts.env);

  // 1) Find existing product by metadata.cellurae_key
  const existingProducts = await stripe.products.search({
    query: `metadata['cellurae_key']:'${opts.productKey}'`,
    limit: 1,
  });

  let productId: string;
  if (existingProducts.data.length > 0) {
    productId = existingProducts.data[0].id;
    await stripe.products.update(productId, {
      name: opts.productName,
      description: opts.productDescription ?? undefined,
      active: true,
    });
  } else {
    const created = await stripe.products.create({
      name: opts.productName,
      description: opts.productDescription ?? undefined,
      metadata: { cellurae_key: opts.productKey },
      tax_code: "txcd_10000000", // general digital goods
    });
    productId = created.id;
  }

  // 2) Find an active price for this product with the right amount.
  //    If a price exists with a DIFFERENT amount, we deactivate it and create a new one,
  //    transferring the lookup_key automatically.
  const prices = await stripe.prices.list({ product: productId, active: true, limit: 100 });
  const matching = prices.data.find(
    (p) => p.unit_amount === opts.amountCents && p.currency === "usd" && !p.recurring,
  );

  let priceId: string;
  if (matching) {
    priceId = matching.id;
    if (matching.lookup_key !== opts.lookupKey) {
      await stripe.prices.update(matching.id, {
        lookup_key: opts.lookupKey,
        transfer_lookup_key: true,
      });
    }
  } else {
    // Deactivate stale prices to keep the catalog clean
    for (const p of prices.data) {
      if (p.id !== matching?.id) {
        try { await stripe.prices.update(p.id, { active: false }); } catch (_) { /* ignore */ }
      }
    }
    const newPrice = await stripe.prices.create({
      product: productId,
      currency: "usd",
      unit_amount: opts.amountCents,
      lookup_key: opts.lookupKey,
      transfer_lookup_key: true,
    });
    priceId = newPrice.id;
  }

  return { env: opts.env, lookupKey: opts.lookupKey, priceId, productId };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    // --- AuthN/Z: require admin role ---
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Unauthorized" }, 401);
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? Deno.env.get("SUPABASE_PUBLISHABLE_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: userData, error: userErr } = await userClient.auth.getUser();
    if (userErr || !userData.user) return json({ error: "Unauthorized" }, 401);

    const admin = createClient(supabaseUrl, serviceKey);
    const { data: roleRow } = await admin
      .from("user_roles")
      .select("role")
      .eq("user_id", userData.user.id)
      .eq("role", "admin")
      .maybeSingle();
    if (!roleRow) return json({ error: "Forbidden — admin only" }, 403);

    // --- Input ---
    const { productId } = await req.json().catch(() => ({}));
    if (!productId || typeof productId !== "string") return json({ error: "productId required" }, 400);

    const { data: product, error: prodErr } = await admin
      .from("digital_products")
      .select("id, slug, title, short_description, price_cents")
      .eq("id", productId)
      .maybeSingle();

    if (prodErr || !product) return json({ error: "Product not found" }, 404);
    if (!product.title) return json({ error: "Product missing title" }, 400);
    if (!product.slug) return json({ error: "Product missing slug" }, 400);
    if (!product.price_cents || product.price_cents < 50) {
      return json({ error: "Price must be at least $0.50 to sync to Stripe" }, 400);
    }

    const lookupKey = lookupKeyFor(product.slug);
    const productKey = product.slug;

    // Always sync sandbox; sync live only if live key configured.
    const results: Record<string, unknown> = {};
    const errors: Record<string, string> = {};

    try {
      results.sandbox = await syncOneEnv({
        env: "sandbox",
        productKey,
        productName: product.title,
        productDescription: product.short_description,
        amountCents: product.price_cents,
        lookupKey,
      });
    } catch (e) {
      errors.sandbox = (e as Error).message;
    }

    if (Deno.env.get("STRIPE_LIVE_SECRET_KEY") || Deno.env.get("STRIPE_LIVE_API_KEY")) {
      try {
        results.live = await syncOneEnv({
          env: "live",
          productKey,
          productName: product.title,
          productDescription: product.short_description,
          amountCents: product.price_cents,
          lookupKey,
        });
      } catch (e) {
        errors.live = (e as Error).message;
      }
    }

    // Save lookup key to DB if at least one env succeeded
    if (results.sandbox || results.live) {
      await admin
        .from("digital_products")
        .update({ stripe_price_id: lookupKey })
        .eq("id", product.id);
    }

    const ok = !!(results.sandbox || results.live);
    return json({ ok, lookupKey, results, errors }, ok ? 200 : 500);
  } catch (e) {
    console.error("sync-stripe-product error:", e);
    return json({ error: (e as Error).message }, 500);
  }
});
