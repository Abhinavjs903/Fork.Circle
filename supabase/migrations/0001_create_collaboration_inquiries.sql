-- FLUXON collaboration inquiry storage.
-- Public clients must never receive a write policy; inserts are performed by the
-- Next.js server using the Supabase service-role key.

create extension if not exists pgcrypto;

create table if not exists public.collaboration_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  full_name text not null,
  email text not null,
  organization text not null,
  role text not null,
  collaboration_type text not null,
  event_name text,
  expected_date text,
  estimated_audience text,
  requirements text not null,
  additional_message text,
  source text not null default 'collaborate'
    check (source in ('homepage', 'collaborate')),
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'contacted', 'closed', 'spam')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists collaboration_inquiries_created_at_idx
  on public.collaboration_inquiries (created_at desc);

create index if not exists collaboration_inquiries_status_idx
  on public.collaboration_inquiries (status);

create index if not exists collaboration_inquiries_email_idx
  on public.collaboration_inquiries (lower(email));

-- Keep inquiry records private. The server uses the service-role key, which
-- bypasses RLS; anon/authenticated users receive no direct table access.
alter table public.collaboration_inquiries enable row level security;

revoke all on table public.collaboration_inquiries from anon, authenticated;
grant all on table public.collaboration_inquiries to service_role;
