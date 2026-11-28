INSERT INTO public.collection_services (slug, name, description, status, readiness_verified, approval_notes, service_location, availability)
VALUES (
  'weight-management-dna-testing',
  'Weight Management DNA Testing',
  'Genetic wellness testing through qualified laboratory partners, exploring traits associated with nutrition, metabolism and weight management. Informational only — not a medical diagnosis.',
  'Coming Soon',
  false,
  '',
  '',
  ''
)
ON CONFLICT (slug) DO NOTHING;