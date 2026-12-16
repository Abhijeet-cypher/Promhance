-- Promhance: admin-granted supporter benefits, separate from subscriptions.
-- Run in the Supabase SQL Editor before enabling benefits in Admin → Users.
-- No rows are seeded: only users explicitly selected by an admin get a gift.

create table if not exists public.user_benefits (
  user_id uuid primary key references auth.users (id) on delete cascade,
  unlimited_usage boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

-- Users must never be able to grant themselves this benefit, even through
-- the Supabase client directly. Only server-side service-role calls can read
-- or write this table; the admin API re-checks ADMIN_EMAILS on every change.
alter table public.user_benefits enable row level security;
revoke all on table public.user_benefits from public, anon, authenticated;
grant select, insert, update on table public.user_benefits to service_role;

comment on table public.user_benefits is
  'Admin-managed gifts. Unlimited usage covers enhancements, refinements and research without changing billing. Revocations retain the last editor and timestamp.';
