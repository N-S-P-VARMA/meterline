create extension if not exists pgcrypto;

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  public_id text unique not null,
  payload jsonb not null,
  current_monthly_cost numeric(14,4) not null default 0,
  optimized_monthly_cost numeric(14,4) not null default 0,
  monthly_savings numeric(14,4) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  company text,
  role text,
  spend_band text,
  report_id text not null,
  monthly_savings numeric(14,4) not null default 0,
  created_at timestamptz not null default now()
);

alter table public.reports enable row level security;
alter table public.leads enable row level security;
-- Public reads must go through a server endpoint that selects only the public report projection.
-- No anon policies are granted. Service-role credentials must remain server-side.
revoke all on public.reports from anon, authenticated;
revoke all on public.leads from anon, authenticated;
