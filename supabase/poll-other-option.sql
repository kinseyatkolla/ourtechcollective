-- Run this if you already created poll_votes from poll.sql.
-- Adds the "other" option and a field for custom ideas.

alter table poll_votes drop constraint if exists poll_votes_option_id_check;

alter table poll_votes
  add constraint poll_votes_option_id_check
  check (option_id in ('music', 'video', 'marketplace', 'other'));

alter table poll_votes
  add column if not exists custom_text text;
