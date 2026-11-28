UPDATE public.digital_products SET stripe_price_id = 'guide_metabolic_reset_onetime'   WHERE slug = '30-day-metabolic-reset';
UPDATE public.digital_products SET stripe_price_id = 'guide_hormonal_balance_onetime'  WHERE slug = 'hormonal-balance-blueprint';
UPDATE public.digital_products SET stripe_price_id = 'guide_energy_vitality_onetime'   WHERE slug = 'energy-and-vitality-system';
UPDATE public.digital_products SET stripe_price_id = 'guide_sacred_alchemy_onetime'    WHERE slug = 'sacred-alchemy';
UPDATE public.digital_products SET stripe_price_id = 'bundle_reset_duo_onetime'        WHERE slug = 'bundle-reset-duo';
UPDATE public.digital_products SET stripe_price_id = 'bundle_feminine_balance_onetime' WHERE slug = 'bundle-feminine-balance';
UPDATE public.digital_products SET stripe_price_id = 'bundle_complete_alchemy_onetime' WHERE slug = 'bundle-complete-alchemy';
UPDATE public.digital_products SET stripe_price_id = 'bundle_sacred_quartet_onetime'   WHERE slug = 'bundle-sacred-quartet';

-- Bundle → included guides mapping (UUIDs from current DB)
UPDATE public.digital_products SET bundle_includes = ARRAY[
  '20eccc3d-76bb-4b28-a67a-135e525063e7'::uuid,  -- Metabolic Reset
  '1bfb5245-1f9d-46a6-811e-6b54635e724e'::uuid   -- Energy & Vitality
] WHERE slug = 'bundle-reset-duo';

UPDATE public.digital_products SET bundle_includes = ARRAY[
  '2be9698d-23ce-4982-a489-9264857e20e1'::uuid,  -- Hormonal Balance
  'e7193f00-8b5c-4842-8a10-76d964df8cc1'::uuid   -- Sacred Alchemy
] WHERE slug = 'bundle-feminine-balance';

UPDATE public.digital_products SET bundle_includes = ARRAY[
  '20eccc3d-76bb-4b28-a67a-135e525063e7'::uuid,  -- Metabolic Reset
  '2be9698d-23ce-4982-a489-9264857e20e1'::uuid,  -- Hormonal Balance
  '1bfb5245-1f9d-46a6-811e-6b54635e724e'::uuid   -- Energy & Vitality
] WHERE slug = 'bundle-complete-alchemy';

UPDATE public.digital_products SET bundle_includes = ARRAY[
  '20eccc3d-76bb-4b28-a67a-135e525063e7'::uuid,
  '2be9698d-23ce-4982-a489-9264857e20e1'::uuid,
  '1bfb5245-1f9d-46a6-811e-6b54635e724e'::uuid,
  'e7193f00-8b5c-4842-8a10-76d964df8cc1'::uuid
] WHERE slug = 'bundle-sacred-quartet';
