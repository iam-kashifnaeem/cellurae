-- Campaigns / landing-page sources
CREATE TABLE public.campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  landing_url TEXT,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage campaigns"
  ON public.campaigns FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER campaigns_set_updated_at
  BEFORE UPDATE ON public.campaigns
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Community members
CREATE TYPE public.payment_status AS ENUM ('unpaid', 'paid', 'refunded', 'comped');
CREATE TYPE public.access_status AS ENUM ('active', 'suspended', 'revoked', 'pending');
CREATE TYPE public.member_category AS ENUM (
  'community_only',
  'community_plus_nutrition',
  'community_plus_products',
  'community_plus_advanced',
  'community_plus_multiple'
);

CREATE TABLE public.community_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  payment_status public.payment_status NOT NULL DEFAULT 'unpaid',
  access_status public.access_status NOT NULL DEFAULT 'pending',
  category public.member_category NOT NULL DEFAULT 'community_only',
  source TEXT,
  joined_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  amount_paid_cents INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_members_email ON public.community_members(email);
ALTER TABLE public.community_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage members"
  ON public.community_members FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER members_set_updated_at
  BEFORE UPDATE ON public.community_members
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Consultations
CREATE TYPE public.consultation_status AS ENUM ('scheduled', 'completed', 'no_show', 'cancelled');

CREATE TABLE public.consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES public.community_members(id) ON DELETE SET NULL,
  lead_id UUID REFERENCES public.consultation_leads(id) ON DELETE SET NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ,
  status public.consultation_status NOT NULL DEFAULT 'scheduled',
  goals_discussed TEXT,
  recommended_next_step TEXT,
  follow_up_needed BOOLEAN NOT NULL DEFAULT false,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.consultations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage consultations"
  ON public.consultations FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER consultations_set_updated_at
  BEFORE UPDATE ON public.consultations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Documents (signed forms/agreements)
CREATE TABLE public.member_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES public.community_members(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  document_type TEXT,
  storage_path TEXT NOT NULL,
  signed BOOLEAN NOT NULL DEFAULT false,
  signed_at TIMESTAMPTZ,
  notes TEXT,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.member_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage documents"
  ON public.member_documents FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Private storage bucket for member documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('member-documents', 'member-documents', false);

CREATE POLICY "Admins read member documents"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'member-documents' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins upload member documents"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'member-documents' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins update member documents"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'member-documents' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins delete member documents"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'member-documents' AND public.has_role(auth.uid(), 'admin'));

-- Seed the existing landing page as a campaign
INSERT INTO public.campaigns (slug, name, landing_url, description, is_active)
VALUES ('main-website', 'Main CelluRae Website', 'https://www.cellurae.com', 'Primary cellurae.com landing page', true);