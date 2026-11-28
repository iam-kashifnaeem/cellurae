-- Status enums
CREATE TYPE public.digital_product_status AS ENUM ('draft','published','hidden');
CREATE TYPE public.purchase_delivery_status AS ENUM ('pending','sent','failed');

-- Products table
CREATE TABLE public.digital_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  short_description text,
  full_details text,
  whats_included text,
  who_its_for text,
  how_to_use text,
  expected_focus text,
  category text,
  price_cents integer NOT NULL DEFAULT 0,
  status public.digital_product_status NOT NULL DEFAULT 'draft',
  stripe_payment_link text,
  pdf_storage_path text,
  email_delivery_enabled boolean NOT NULL DEFAULT true,
  notes text,
  sort_order integer NOT NULL DEFAULT 0,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER digital_products_set_updated_at
BEFORE UPDATE ON public.digital_products
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.digital_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published products"
ON public.digital_products FOR SELECT
TO anon, authenticated
USING (status = 'published');

CREATE POLICY "Staff can view all products"
ON public.digital_products FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'staff'::app_role) OR has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins manage products"
ON public.digital_products FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Purchases table
CREATE TABLE public.digital_product_purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.digital_products(id) ON DELETE SET NULL,
  client_name text,
  client_email text NOT NULL,
  amount_cents integer,
  stripe_session_id text,
  purchased_at timestamptz NOT NULL DEFAULT now(),
  delivery_status public.purchase_delivery_status NOT NULL DEFAULT 'pending',
  delivered_at timestamptz,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER digital_product_purchases_set_updated_at
BEFORE UPDATE ON public.digital_product_purchases
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.digital_product_purchases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage purchases"
ON public.digital_product_purchases FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Staff can view purchases"
ON public.digital_product_purchases FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'staff'::app_role));

-- Storage bucket for PDFs (private)
INSERT INTO storage.buckets (id, name, public)
VALUES ('digital-products','digital-products', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Admins manage digital product files"
ON storage.objects FOR ALL
TO authenticated
USING (bucket_id = 'digital-products' AND has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (bucket_id = 'digital-products' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Staff can read digital product files"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'digital-products' AND has_role(auth.uid(), 'staff'::app_role));

-- Seed the three starter guides as drafts
INSERT INTO public.digital_products (
  slug, title, short_description, full_details, whats_included, who_its_for, how_to_use, expected_focus, category, price_cents, status, sort_order
) VALUES
(
  '30-day-metabolic-reset',
  '30-Day Metabolic Reset',
  'A guided 30-day lifestyle protocol to reset daily routines, support metabolism, improve consistency, and rebuild healthy habits from the ground up.',
  'A comprehensive, structured 30-day wellness journey designed to help you re-establish the foundations of metabolic wellness through daily routines, intentional nourishment, mindful movement, and reflective practice.',
  E'• Meal rhythm guidance\n• Hydration support\n• Detox-style food reset\n• Movement and habit tracking\n• Weekly reflection prompts\n• Educational topics may include metabolic support options such as GLP-1 wellness discussions, NAD+ education, and lifestyle-based metabolic support',
  'Women seeking to reset their metabolic rhythm, build sustainable lifestyle habits, and explore foundational wellness practices.',
  'Read the introduction, then follow the daily prompts in order. Use the weekly reflection pages each Sunday. Pair with a journal for best results.',
  'Metabolic rhythm, daily consistency, hydration, mindful nourishment, gentle movement.',
  'Lifestyle Reset', 0, 'draft', 1
),
(
  'hormonal-balance-blueprint',
  'Hormonal Balance Blueprint',
  'A holistic lifestyle blueprint for women navigating hormonal shifts, perimenopause, low energy, mood changes, sleep disruption, and body changes.',
  'An educational and reflective guide for women in transition. The Blueprint walks you through hormonal wellness fundamentals and provides a structured framework for tracking symptoms and building daily rituals that support resilience.',
  E'• Hormonal wellness education\n• Food and lifestyle rhythm support\n• Sleep and stress support\n• Symptom reflection tracker\n• Questions to discuss with a licensed provider\n• Educational peptide topics may include NAD+ for cellular wellness, GHK-Cu for skin and hair wellness, and general hormone-support education',
  'Women in perimenopause, post-partum, or any season of hormonal change who want lifestyle-first education and a clear conversation framework with their provider.',
  'Begin with the education chapters, then use the symptom tracker daily for 14 days. Bring the provider question prompts to your next appointment.',
  'Hormonal wellness education, symptom awareness, sleep, stress, and reflective tracking.',
  'Hormonal Wellness', 0, 'draft', 2
),
(
  'energy-and-vitality-system',
  'Energy & Vitality System',
  'A structured wellness guide designed to support everyday energy, movement, sleep, hydration, and daily vitality.',
  'A practical, no-fluff system for rebuilding daily energy through small, repeatable rituals. Each section gives you a routine to try, a prompt to reflect on, and educational context to deepen your understanding.',
  E'• Morning and evening routines\n• Hydration and mineral support\n• Gentle movement plan\n• Energy tracking\n• Fatigue reflection prompts\n• Educational peptide topics may include NAD+ for cellular energy, MOTS-c for metabolic wellness, and Glutathione for antioxidant wellness',
  'Anyone experiencing low energy, afternoon fatigue, or seeking a clear daily rhythm to support vitality.',
  'Set up your morning and evening routines in week one. Track your energy daily. Revisit the reflection prompts every Friday.',
  'Daily energy, hydration, sleep, movement, and recovery rituals.',
  'Vitality', 0, 'draft', 3
);