REVOKE SELECT ON public.digital_products FROM anon, authenticated;
REVOKE UPDATE, INSERT ON public.digital_products FROM anon;
GRANT SELECT (id, slug, title, short_description, full_details, whats_included, who_its_for, how_to_use, expected_focus, category, price_cents, status, stripe_payment_link, email_delivery_enabled, notes, sort_order, created_by, created_at, updated_at, cover_image_url, stripe_price_id, bundle_includes, compare_at_price_cents) ON public.digital_products TO anon, authenticated;
GRANT ALL ON public.digital_products TO service_role;