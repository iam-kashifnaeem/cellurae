REVOKE SELECT (pdf_storage_path, pdf_storage_paths) ON public.digital_products FROM anon;
REVOKE SELECT (pdf_storage_path, pdf_storage_paths) ON public.digital_products FROM authenticated;
GRANT SELECT (pdf_storage_path, pdf_storage_paths) ON public.digital_products TO service_role;