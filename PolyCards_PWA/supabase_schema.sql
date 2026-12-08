-- Execute no SQL Editor do seu projeto Supabase.
create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  front text not null,
  back text not null,
  language text not null default 'en',
  voice text,
  created_at timestamptz not null default now(),
  due_at timestamptz,
  interval_days integer not null default 0,
  ease real not null default 2.5,
  repetitions integer not null default 0,
  last_review timestamptz
);
create index if not exists cards_user_due_idx on public.cards(user_id, due_at);
alter table public.cards enable row level security;
drop policy if exists "Users can read own cards" on public.cards;
drop policy if exists "Users can insert own cards" on public.cards;
drop policy if exists "Users can update own cards" on public.cards;
drop policy if exists "Users can delete own cards" on public.cards;
create policy "Users can read own cards" on public.cards for select using (auth.uid() = user_id);
create policy "Users can insert own cards" on public.cards for insert with check (auth.uid() = user_id);
create policy "Users can update own cards" on public.cards for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can delete own cards" on public.cards for delete using (auth.uid() = user_id);
