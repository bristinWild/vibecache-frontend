-- Run this in Supabase SQL Editor.
create table if not exists public.workspace_projects (
  id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  project jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (id, user_id)
);

create table if not exists public.workspace_activity_logs (
  id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  activity jsonb not null,
  created_at timestamptz not null default now(),
  primary key (id, user_id)
);

alter table public.workspace_projects enable row level security;
alter table public.workspace_activity_logs enable row level security;

create policy "Users can read their workspace projects" on public.workspace_projects for select using (auth.uid() = user_id);
create policy "Users can create their workspace projects" on public.workspace_projects for insert with check (auth.uid() = user_id);
create policy "Users can update their workspace projects" on public.workspace_projects for update using (auth.uid() = user_id);
create policy "Users can delete their workspace projects" on public.workspace_projects for delete using (auth.uid() = user_id);
create policy "Users can read their workspace activity" on public.workspace_activity_logs for select using (auth.uid() = user_id);
create policy "Users can create their workspace activity" on public.workspace_activity_logs for insert with check (auth.uid() = user_id);
create policy "Users can delete their workspace activity" on public.workspace_activity_logs for delete using (auth.uid() = user_id);
