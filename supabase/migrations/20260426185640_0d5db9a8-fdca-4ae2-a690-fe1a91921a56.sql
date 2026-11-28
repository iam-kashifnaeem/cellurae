-- Create public email-assets bucket for logos and email images
insert into storage.buckets (id, name, public)
values ('email-assets', 'email-assets', true)
on conflict (id) do update set public = true;

-- Public read access for email assets
create policy "Public read access for email-assets"
on storage.objects for select
using (bucket_id = 'email-assets');

-- Admins can upload/manage email assets
create policy "Admins can manage email-assets"
on storage.objects for all
using (
  bucket_id = 'email-assets'
  and public.has_role(auth.uid(), 'admin')
)
with check (
  bucket_id = 'email-assets'
  and public.has_role(auth.uid(), 'admin')
);