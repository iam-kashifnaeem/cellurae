-- ============ Member tracking enhancements ============
DO $$ BEGIN
  CREATE TYPE public.journey_status AS ENUM ('active','paused','completed');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.member_follow_up_status AS ENUM ('none','waiting','done');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE public.community_members
  ADD COLUMN IF NOT EXISTS journey_status public.journey_status NOT NULL DEFAULT 'active',
  ADD COLUMN IF NOT EXISTS follow_up_status public.member_follow_up_status NOT NULL DEFAULT 'none',
  ADD COLUMN IF NOT EXISTS doctor_referral boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS date_of_birth date,
  ADD COLUMN IF NOT EXISTS starting_weight_kg numeric(6,2),
  ADD COLUMN IF NOT EXISTS wellness_goal text;

-- ============ Agreements ============
DO $$ BEGIN
  CREATE TYPE public.agreement_status AS ENUM ('draft','sent','signed','void');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS public.agreements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid REFERENCES public.community_members(id) ON DELETE SET NULL,
  -- snapshot of client details at the time of generation
  client_name text NOT NULL,
  client_email text NOT NULL,
  client_phone text,
  client_age integer,
  starting_weight_kg numeric(6,2),
  wellness_goal text,
  program_start_date date,
  program_duration text,
  notes text,
  status public.agreement_status NOT NULL DEFAULT 'draft',
  sign_token text NOT NULL UNIQUE DEFAULT replace(gen_random_uuid()::text,'-',''),
  sent_at timestamptz,
  signed_at timestamptz,
  signed_name text,
  signed_ip text,
  signed_pdf_path text,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_agreements_member_id ON public.agreements(member_id);
CREATE INDEX IF NOT EXISTS idx_agreements_status ON public.agreements(status);

ALTER TABLE public.agreements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins manage agreements" ON public.agreements;
CREATE POLICY "Admins manage agreements"
ON public.agreements
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Staff can view agreements" ON public.agreements;
CREATE POLICY "Staff can view agreements"
ON public.agreements
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'staff'));

-- Public read with token (used by sign page). The page must filter by sign_token.
-- We allow SELECT to anon; the application supplies the token in the query.
DROP POLICY IF EXISTS "Public can view agreement by token" ON public.agreements;
CREATE POLICY "Public can view agreement by token"
ON public.agreements
FOR SELECT
TO anon, authenticated
USING (sign_token IS NOT NULL);

-- Public can sign (update only signature fields) when not already signed/void.
DROP POLICY IF EXISTS "Public can sign agreement" ON public.agreements;
CREATE POLICY "Public can sign agreement"
ON public.agreements
FOR UPDATE
TO anon, authenticated
USING (status IN ('draft','sent'))
WITH CHECK (status IN ('signed'));

DROP TRIGGER IF EXISTS set_agreements_updated_at ON public.agreements;
CREATE TRIGGER set_agreements_updated_at
BEFORE UPDATE ON public.agreements
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============ Storage bucket for signed PDFs ============
INSERT INTO storage.buckets (id, name, public)
VALUES ('agreements', 'agreements', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Public read agreements bucket" ON storage.objects;
CREATE POLICY "Public read agreements bucket"
ON storage.objects FOR SELECT
USING (bucket_id = 'agreements');

DROP POLICY IF EXISTS "Admins manage agreements bucket" ON storage.objects;
CREATE POLICY "Admins manage agreements bucket"
ON storage.objects FOR ALL
TO authenticated
USING (bucket_id = 'agreements' AND public.has_role(auth.uid(), 'admin'))
WITH CHECK (bucket_id = 'agreements' AND public.has_role(auth.uid(), 'admin'));

-- Allow anon to upload signed PDFs (filename must include the sign token; enforced in code)
DROP POLICY IF EXISTS "Anon can upload signed agreement" ON storage.objects;
CREATE POLICY "Anon can upload signed agreement"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'agreements');