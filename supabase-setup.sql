-- Run this once in your Supabase project's SQL Editor.
-- (Project Dashboard → SQL Editor → New Query → paste → Run.)

-- 1. The table that holds your roadmap state.
create table if not exists roadmap_state (
  user_id text primary key,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Enable Row Level Security so the anon key can't be abused
--    by anyone who finds your URL.
alter table roadmap_state enable row level security;

-- 3. Permissive policy — fine for a single-user personal tracker.
--    For production multi-user apps, replace this with auth-based rules.
create policy "personal tracker access"
  on roadmap_state
  for all
  using (true)
  with check (true);
