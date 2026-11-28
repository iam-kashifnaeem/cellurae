-- Stripe price lookup_key (e.g. 'guide_metabolic_reset_onetime')
ALTER TABLE public.digital_products
  ADD COLUMN IF NOT EXISTS stripe_price_id text;

-- For bundles: array of digital_products.id whose PDFs should be delivered
ALTER TABLE public.digital_products
  ADD COLUMN IF NOT EXISTS bundle_includes uuid[] NOT NULL DEFAULT '{}';

-- Prevent duplicate purchase rows from webhook retries
CREATE UNIQUE INDEX IF NOT EXISTS digital_product_purchases_stripe_session_id_key
  ON public.digital_product_purchases (stripe_session_id)
  WHERE stripe_session_id IS NOT NULL;

-- Allow webhook (service role) to insert purchases — service role already bypasses RLS,
-- but we add an explicit policy for clarity in case anon-keyed callers are used later.
-- (No change needed; existing admin policy + service_role bypass covers this.)
