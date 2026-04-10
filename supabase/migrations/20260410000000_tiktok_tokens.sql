-- TikSync: store TikTok OAuth tokens linked to Supabase auth users
-- Access tokens are ONLY read by Vercel serverless functions via the service role key.
-- No client-facing RLS policies are created so the anon key cannot read token values.

create table if not exists public.tiktok_tokens (
  id              uuid        default gen_random_uuid() primary key,
  user_id         uuid        not null references auth.users(id) on delete cascade,
  tiktok_user_id  text        not null,
  access_token    text        not null,
  refresh_token   text,
  scope           text,
  expires_at      timestamptz,
  created_at      timestamptz default now() not null,
  updated_at      timestamptz default now() not null,

  constraint tiktok_tokens_user_id_key unique (user_id)
);

-- Enable RLS — the service role bypasses this automatically.
-- No permissive policies are created, so the anon/authenticated roles
-- cannot read, write, or even confirm the existence of rows.
alter table public.tiktok_tokens enable row level security;

-- Index for fast token look-ups by user_id
create index if not exists tiktok_tokens_user_id_idx on public.tiktok_tokens (user_id);
