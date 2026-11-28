ALTER TABLE public.digital_products
  ADD COLUMN IF NOT EXISTS pdf_storage_paths text[] NOT NULL DEFAULT '{}';

-- Backfill the new array column from the existing single path
UPDATE public.digital_products
SET pdf_storage_paths = ARRAY[pdf_storage_path]
WHERE pdf_storage_path IS NOT NULL
  AND (pdf_storage_paths IS NULL OR array_length(pdf_storage_paths, 1) IS NULL);