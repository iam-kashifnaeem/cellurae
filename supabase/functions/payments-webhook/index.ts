import { createClient } from "npm:@supabase/supabase-js@2";
import { type StripeEnv, createStripeClient, verifyWebhook } from "../_shared/stripe.ts";

let _supabase: ReturnType<typeof createClient> | null = null;
function getSupabase() {
  if (!_supabase) {
    _supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
  }
  return _supabase;
}

const SIGNED_URL_HOURS = 72;

async function handleCheckoutCompleted(session: any, env: StripeEnv) {
  const supabase = getSupabase();
  const sessionId = session.id as string;
  const customerEmail =
    session.customer_email ||
    session.customer_details?.email ||
    session.metadata?.customer_email ||
    null;

  if (!customerEmail) {
    console.error("No customer_email on session", sessionId);
    return;
  }

  // Idempotency: skip if already recorded
  const { data: existing } = await supabase
    .from("digital_product_purchases")
    .select("id")
    .eq("stripe_session_id", sessionId)
    .maybeSingle();
  if (existing) {
    console.log("Session already processed:", sessionId);
    return;
  }

  // Resolve which lookup_key (priceId) was bought
  const stripe = createStripeClient(env);
  let lookupKey: string | null = session.metadata?.priceId ?? null;
  if (!lookupKey) {
    const items = await stripe.checkout.sessions.listLineItems(sessionId, { limit: 1 });
    const priceObj = items.data[0]?.price;
    if (priceObj) {
      const fullPrice = await stripe.prices.retrieve(priceObj.id);
      lookupKey = fullPrice.lookup_key ?? null;
    }
  }
  if (!lookupKey) {
    console.error("Unable to resolve lookup_key for session", sessionId);
    return;
  }

  // Find the digital product
  const { data: product, error: productErr } = await supabase
    .from("digital_products")
    .select("id, slug, title, pdf_storage_path, pdf_storage_paths, bundle_includes, email_delivery_enabled")
    .eq("stripe_price_id", lookupKey)
    .maybeSingle();
  if (productErr || !product) {
    console.error("Product not found for lookup_key", lookupKey, productErr);
    return;
  }

  const amountCents =
    typeof session.amount_total === "number" ? session.amount_total : null;
  const customerName = session.customer_details?.name ?? null;

  // Insert purchase row (delivery pending)
  const { data: purchaseRow, error: insertErr } = await supabase
    .from("digital_product_purchases")
    .insert({
      product_id: product.id,
      client_email: customerEmail,
      client_name: customerName,
      amount_cents: amountCents,
      stripe_session_id: sessionId,
      delivery_status: "pending",
    })
    .select("id")
    .single();
  if (insertErr) {
    console.error("Failed to insert purchase:", insertErr);
    return;
  }

  if (!product.email_delivery_enabled) {
    console.log("Email delivery disabled for product; skipping send.");
    return;
  }

  // Helper: collect all storage paths for a product (array column + legacy single)
  const collectPaths = (p: { pdf_storage_paths?: string[] | null; pdf_storage_path?: string | null }): string[] => {
    const arr = Array.isArray(p.pdf_storage_paths) ? p.pdf_storage_paths.filter(Boolean) : [];
    if (arr.length > 0) return arr;
    return p.pdf_storage_path ? [p.pdf_storage_path] : [];
  };

  // Build download links: bundle = multiple member products, single = this product's files
  const includedIds: string[] =
    Array.isArray(product.bundle_includes) && product.bundle_includes.length > 0
      ? (product.bundle_includes as string[])
      : [];

  let downloads: Array<{ title: string; url: string }> = [];

  const sourceProducts: Array<{ title: string; paths: string[] }> = [];

  if (includedIds.length > 0) {
    const { data: members } = await supabase
      .from("digital_products")
      .select("id, title, pdf_storage_path, pdf_storage_paths")
      .in("id", includedIds);
    for (const m of members ?? []) {
      sourceProducts.push({ title: m.title as string, paths: collectPaths(m) });
    }
  } else {
    sourceProducts.push({ title: product.title as string, paths: collectPaths(product) });
  }

  for (const sp of sourceProducts) {
    if (sp.paths.length === 0) continue;
    for (let i = 0; i < sp.paths.length; i++) {
      const path = sp.paths[i];
      const { data: signed } = await supabase.storage
        .from("digital-products")
        .createSignedUrl(path, SIGNED_URL_HOURS * 3600);
      if (signed?.signedUrl) {
        const label = sp.paths.length > 1 ? `${sp.title} (${i + 1}/${sp.paths.length})` : sp.title;
        downloads.push({ title: label, url: signed.signedUrl });
      }
    }
  }

  if (downloads.length === 0) {
    console.error("No PDFs available to deliver for product", product.slug);
    await supabase
      .from("digital_product_purchases")
      .update({ delivery_status: "failed", notes: "No PDF uploaded for product" })
      .eq("id", purchaseRow.id);
    return;
  }

  // Send email — single template handles 1 or many download links
  const primary = downloads[0];
  const { error: emailErr } = await supabase.functions.invoke("send-transactional-email", {
    body: {
      templateName: "digital-product-delivery",
      recipientEmail: customerEmail,
      idempotencyKey: `digital-delivery-${purchaseRow.id}`,
      templateData: {
        clientName: customerName ?? undefined,
        productTitle: product.title,
        downloadUrl: primary.url,
        expiresInHours: SIGNED_URL_HOURS,
        // Extra fields used when the bundle has more than one PDF
        downloads,
        isBundle: downloads.length > 1,
      },
    },
  });

  if (emailErr) {
    console.error("Email send failed:", emailErr);
    await supabase
      .from("digital_product_purchases")
      .update({ delivery_status: "failed", notes: String(emailErr.message ?? emailErr) })
      .eq("id", purchaseRow.id);
    return;
  }

  await supabase
    .from("digital_product_purchases")
    .update({ delivery_status: "sent", delivered_at: new Date().toISOString() })
    .eq("id", purchaseRow.id);
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const rawEnv = new URL(req.url).searchParams.get("env");
  if (rawEnv !== "sandbox" && rawEnv !== "live") {
    return new Response(JSON.stringify({ received: true, ignored: "invalid env" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
  const env: StripeEnv = rawEnv;

  try {
    const event = await verifyWebhook(req, env);

    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded":
        await handleCheckoutCompleted(event.data.object, env);
        break;
      default:
        console.log("Unhandled event:", event.type);
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("Webhook error:", e);
    return new Response("Webhook error", { status: 400 });
  }
});
