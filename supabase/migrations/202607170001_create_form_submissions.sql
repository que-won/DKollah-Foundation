create extension if not exists pgcrypto;

create table if not exists public.form_submissions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('contact', 'volunteer', 'donation', 'partnership', 'newsletter', 'general')),
  full_name text,
  email text,
  phone text,
  subject text,
  message text,
  source_page text,
  ip_address text,
  user_agent text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists form_submissions_type_created_at_idx
  on public.form_submissions (type, created_at desc);

create index if not exists form_submissions_email_idx
  on public.form_submissions (email);

alter table public.form_submissions enable row level security;

drop policy if exists "Service role manages form submissions" on public.form_submissions;

create policy "Service role manages form submissions"
  on public.form_submissions
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
