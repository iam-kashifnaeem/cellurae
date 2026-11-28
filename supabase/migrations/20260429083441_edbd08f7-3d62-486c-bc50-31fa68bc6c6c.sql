UPDATE public.digital_products
SET whats_included = replace(whats_included, '\n', E'\n')
WHERE whats_included LIKE '%\n%';

UPDATE public.digital_products
SET full_details = replace(full_details, '\n', E'\n')
WHERE full_details LIKE '%\n%';

UPDATE public.digital_products
SET who_its_for = replace(who_its_for, '\n', E'\n')
WHERE who_its_for LIKE '%\n%';

UPDATE public.digital_products
SET how_to_use = replace(how_to_use, '\n', E'\n')
WHERE how_to_use LIKE '%\n%';

UPDATE public.digital_products
SET expected_focus = replace(expected_focus, '\n', E'\n')
WHERE expected_focus LIKE '%\n%';
