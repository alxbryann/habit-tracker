-- Habit Tracker: initial schema with Row Level Security (Supabase / PostgreSQL)

create table public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  description text,
  frequency text not null check (frequency in ('daily', 'weekly', 'custom')),
  frequency_days integer[],
  color text not null default '#6366f1',
  icon text not null default 'circle',
  created_at timestamptz not null default now(),
  archived_at timestamptz
);

create table public.habit_completions (
  id uuid primary key default gen_random_uuid(),
  habit_id uuid not null references public.habits (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  completed_at date not null,
  notes text,
  unique (habit_id, completed_at)
);

create index habit_completions_habit_id_idx on public.habit_completions (habit_id);
create index habit_completions_user_id_idx on public.habit_completions (user_id);
create index habits_user_id_idx on public.habits (user_id);

alter table public.habits enable row level security;
alter table public.habit_completions enable row level security;

create policy "habits_select_own"
  on public.habits for select
  using (auth.uid() = user_id);

create policy "habits_insert_own"
  on public.habits for insert
  with check (auth.uid() = user_id);

create policy "habits_update_own"
  on public.habits for update
  using (auth.uid() = user_id);

create policy "habits_delete_own"
  on public.habits for delete
  using (auth.uid() = user_id);

create policy "completions_select_own"
  on public.habit_completions for select
  using (auth.uid() = user_id);

create policy "completions_insert_own"
  on public.habit_completions for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.habits h
      where h.id = habit_id and h.user_id = auth.uid()
    )
  );

create policy "completions_update_own"
  on public.habit_completions for update
  using (auth.uid() = user_id);

create policy "completions_delete_own"
  on public.habit_completions for delete
  using (auth.uid() = user_id);
