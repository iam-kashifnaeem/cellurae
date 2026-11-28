import { type StripeEnv, createStripeClient } from "../_shared/stripe.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }

  try {
    const { priceId, customerEmail, returnUrl, environment } = await req.json();

    if (!priceId || typeof priceId !== "string" || !/^[a-zA-Z0-9_-]+$/.test(priceId)) {
      return new Response(JSON.stringify({ error: "Invalid priceId" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!returnUrl || typeof returnUrl !== "string") {
      return new Response(JSON.stringify({ error: "Missing returnUrl" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const requestedEnv: StripeEnv = environment === "live" ? "live" : "sandbox";
    const hasLive = !!(Deno.env.get("STRIPE_LIVE_SECRET_KEY") || Deno.env.get("STRIPE_LIVE_API_KEY"));

    // Try requested env first; if price isn't found, try the other env so
    // newly-created products work even before the live catalog is synced.
    const tryOrder: StripeEnv[] = requestedEnv === "live"
      ? (hasLive ? ["live", "sandbox"] : ["sandbox"])
      : (hasLive ? ["sandbox", "live"] : ["sandbox"]);

    let chosenEnv: StripeEnv | null = null;
    let stripePrice: any = null;
    const lookupErrors: Record<string, string> = {};

    for (const env of tryOrder) {
      try {
        const stripe = createStripeClient(env);
        const prices = await stripe.prices.list({ lookup_keys: [priceId], limit: 1, active: true });
        if (prices?.data?.length) {
          chosenEnv = env;
          stripePrice = prices.data[0];
          break;
        }
        lookupErrors[env] = "not_found";
      } catch (e) {
        lookupErrors[env] = (e as Error).message;
      }
    }

    if (!chosenEnv || !stripePrice) {
      console.error("Price not found in any env:", { priceId, lookupErrors });
      return new Response(
        JSON.stringify({
          error: "This product isn't connected to checkout yet. Please ask the admin to sync it in the dashboard.",
          priceId,
          tried: tryOrder,
        }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const stripe = createStripeClient(chosenEnv);


    const isRecurring = stripePrice.type === "recurring";

    const session = await stripe.checkout.sessions.create({
      line_items: [{ price: stripePrice.id, quantity: 1 }],
      mode: isRecurring ? "subscription" : "payment",
      ui_mode: "embedded_page",
      return_url: returnUrl,
      managed_payments: { enabled: true },
      ...(customerEmail && { customer_email: customerEmail }),
      metadata: {
        priceId,
        managed_payments: "true",
      },
    });

    return new Response(JSON.stringify({ clientSecret: session.client_secret }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("create-checkout error:", e);
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
