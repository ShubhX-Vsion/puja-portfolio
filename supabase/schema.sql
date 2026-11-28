-- Run only in the NEW Supabase project created for Puja Rani Roy.
-- Do not run this in the original ShubhX Supabase project.

create table if not exists public.portfolio_state (
  id text primary key,
  certificates jsonb not null default '[]'::jsonb,
  resume_pdf jsonb,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_state enable row level security;

grant select on public.portfolio_state to anon, authenticated;
grant insert, update on public.portfolio_state to authenticated;

drop policy if exists "Public can read Puja portfolio state" on public.portfolio_state;
create policy "Public can read Puja portfolio state"
  on public.portfolio_state
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Puja owner can insert portfolio state" on public.portfolio_state;
create policy "Puja owner can insert portfolio state"
  on public.portfolio_state
  for insert
  to authenticated
  with check (
    id = 'puja-portfolio-main'
    and (auth.jwt() ->> 'email') = 'pujaroy56661@gmail.com'
  );

drop policy if exists "Puja owner can update portfolio state" on public.portfolio_state;
create policy "Puja owner can update portfolio state"
  on public.portfolio_state
  for update
  to authenticated
  using (
    id = 'puja-portfolio-main'
    and (auth.jwt() ->> 'email') = 'pujaroy56661@gmail.com'
  )
  with check (
    id = 'puja-portfolio-main'
    and (auth.jwt() ->> 'email') = 'pujaroy56661@gmail.com'
  );

insert into storage.buckets (id, name, public)
values ('puja-portfolio-files', 'puja-portfolio-files', true)
on conflict (id) do nothing;

drop policy if exists "Public can read Puja portfolio files" on storage.objects;
create policy "Public can read Puja portfolio files"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'puja-portfolio-files');

drop policy if exists "Puja owner can upload portfolio files" on storage.objects;
create policy "Puja owner can upload portfolio files"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'puja-portfolio-files'
    and (auth.jwt() ->> 'email') = 'pujaroy56661@gmail.com'
  );

drop policy if exists "Puja owner can update portfolio files" on storage.objects;
create policy "Puja owner can update portfolio files"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'puja-portfolio-files'
    and (auth.jwt() ->> 'email') = 'pujaroy56661@gmail.com'
  )
  with check (
    bucket_id = 'puja-portfolio-files'
    and (auth.jwt() ->> 'email') = 'pujaroy56661@gmail.com'
  );

drop policy if exists "Puja owner can delete portfolio files" on storage.objects;
create policy "Puja owner can delete portfolio files"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'puja-portfolio-files'
    and (auth.jwt() ->> 'email') = 'pujaroy56661@gmail.com'
  );

-- The app's first owner write uses upsert on id='puja-portfolio-main'.
-- No initial row is required; Supabase upsert creates it after owner login.
