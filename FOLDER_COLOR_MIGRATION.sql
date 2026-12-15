-- Safe, additive change for an EXISTING SoonNote Supabase project.
-- Adds a nullable color column only. Existing rows remain untouched (NULL lets the
-- first upgraded device publish its locally chosen colors instead of replacing them
-- with a default color). No table or row is deleted.
alter table public.folders
  add column if not exists color integer;
