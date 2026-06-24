-- Run this in the Supabase SQL Editor for your project.
-- Dashboard → SQL → New query → paste → Run

create table if not exists poll_votes (
  id uuid primary key default gen_random_uuid(),
  poll_id text not null,
  voter_key text not null,
  option_id text not null check (option_id in ('music', 'video', 'marketplace', 'other')),
  custom_text text,
  updated_at timestamptz not null default now(),
  unique (poll_id, voter_key)
);

create index if not exists poll_votes_poll_id_idx on poll_votes (poll_id);

alter table poll_votes enable row level security;

create policy "Anyone can read poll votes"
  on poll_votes
  for select
  to anon, authenticated
  using (true);

create policy "Anyone can insert poll votes"
  on poll_votes
  for insert
  to anon, authenticated
  with check (
    poll_id is not null
    and voter_key is not null
    and option_id is not null
  );

create policy "Anyone can update poll votes"
  on poll_votes
  for update
  to anon, authenticated
  using (true)
  with check (true);

create or replace function get_poll_results(p_poll_id text)
returns table (option_id text, vote_count bigint)
language sql
security definer
set search_path = public
stable
as $$
  select option_id, count(*)
  from poll_votes
  where poll_id = p_poll_id
  group by option_id;
$$;

grant execute on function get_poll_results(text) to anon, authenticated;
