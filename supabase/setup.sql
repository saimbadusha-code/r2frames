-- R2FRAMES BACKEND SETUP. Run this ONCE in Supabase: SQL Editor -> New query -> paste -> Run.
-- BEFORE RUNNING: change YOUR_ADMIN_EMAIL below to the email you will use to log in to the admin page.

create table if not exists admins (email text primary key);
alter table admins enable row level security;   -- no policies: nobody can read it through the API
insert into admins (email) values ('YOUR_ADMIN_EMAIL') on conflict do nothing;

create or replace function is_admin() returns boolean
language sql security definer set search_path = public stable
as $$ select exists (select 1 from admins where email = (auth.jwt() ->> 'email')) $$;

-- Website content: one row (id 1) holding all text and photo links
create table if not exists site_content (
  id int primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);
alter table site_content enable row level security;
create policy "anyone can read content" on site_content for select using (true);
create policy "admin adds content" on site_content for insert to authenticated with check (is_admin());
create policy "admin edits content" on site_content for update to authenticated using (is_admin()) with check (is_admin());

-- Customer enquiries from the Order page
create table if not exists enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  name text not null check (char_length(name) between 1 and 100),
  contact text not null check (char_length(contact) between 3 and 150),
  service text check (char_length(service) <= 100),
  package text check (char_length(package) <= 50),
  details text check (char_length(details) <= 2000),
  done boolean not null default false
);
alter table enquiries enable row level security;
create policy "anyone can send an enquiry" on enquiries for insert to anon, authenticated with check (done = false);
create policy "admin reads enquiries" on enquiries for select to authenticated using (is_admin());
create policy "admin updates enquiries" on enquiries for update to authenticated using (is_admin()) with check (is_admin());
create policy "admin deletes enquiries" on enquiries for delete to authenticated using (is_admin());

-- Photo storage
insert into storage.buckets (id, name, public) values ('site-images', 'site-images', true) on conflict do nothing;
create policy "anyone can view photos" on storage.objects for select using (bucket_id = 'site-images');
create policy "admin uploads photos" on storage.objects for insert to authenticated with check (bucket_id = 'site-images' and is_admin());
create policy "admin edits photos" on storage.objects for update to authenticated using (bucket_id = 'site-images' and is_admin());
create policy "admin deletes photos" on storage.objects for delete to authenticated using (bucket_id = 'site-images' and is_admin());
