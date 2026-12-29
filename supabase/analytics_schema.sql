-- ============================================================
-- LeTrongNgocHo.cv — Self-hosted Realtime Analytics Schema
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================

create table if not exists public.analytics_events (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  event_type text not null check (event_type in ('pageview', 'click', 'engagement')),
  event_name text,
  event_label text,
  page_path text not null default '/',
  session_id text not null,
  visitor_id text not null,
  is_returning boolean not null default false,
  referrer text,
  source text not null default 'Direct',
  country text default 'Unknown',
  city text default 'Unknown',
  device_type text default 'Desktop',
  os text default 'Other',
  browser text default 'Other',
  duration_sec integer not null default 0 check (duration_sec >= 0 and duration_sec <= 3600)
);

-- Indexes for fast dashboard queries
create index if not exists idx_analytics_created_at
  on public.analytics_events (created_at desc);

create index if not exists idx_analytics_type_created
  on public.analytics_events (event_type, created_at desc);

create index if not exists idx_analytics_session
  on public.analytics_events (session_id);

-- Lock down table: only server-side service_role key can read/write
alter table public.analytics_events enable row level security;
