-- SoonNote — Supabase schema (RECONSTRUCTED, v8.5)
--
-- The original schema.sql was not part of the uploaded package. This file was rebuilt from
-- the sync code in index.html (toRow / fromRow / queries) and from the RLS SQL that the app
-- itself shows under "Show security (RLS) setup SQL".
-- Use it ONLY to create the tables in a NEW Supabase project. Do not run it against a live
-- database: the real tables may differ (column types, primary key, extra columns).
--
-- App tables
--   public.notes   id, user_id, folder, color, type, title, content, items (jsonb), pinned,
--                  locked, sort_index, created_at / updated_at (bigint, epoch milliseconds),
--                  deleted, remind_at (read by the app, never written)
--   public.folders id, user_id, name, color, created_at (bigint, epoch milliseconds)

create table if not exists public.notes (
  id          text     not null,
  user_id     uuid     not null default auth.uid() references auth.users(id) on delete cascade,
  folder      text     not null default '',
  color       integer  not null default 0,
  type        text     not null default 'note',
  title       text     not null default '',
  content     text     not null default '',
  items       jsonb    not null default '[]'::jsonb,
  pinned      boolean  not null default false,
  locked      boolean  not null default false,
  sort_index  integer  not null default 0,
  created_at  bigint   not null default (extract(epoch from now()) * 1000)::bigint,
  updated_at  bigint   not null default (extract(epoch from now()) * 1000)::bigint,
  deleted     boolean  not null default false,
  remind_at   bigint,
  primary key (user_id, id)
);

create table if not exists public.folders (
  id          text     not null,
  user_id     uuid     not null default auth.uid() references auth.users(id) on delete cascade,
  name        text     not null default '',
  color       integer  not null default 0,
  created_at  bigint   not null default (extract(epoch from now()) * 1000)::bigint,
  primary key (user_id, id)
);

-- Row Level Security — same statements as the app's "Show security (RLS) setup SQL".
-- Without this, anyone holding the public key in the app can read and delete every user's notes.
alter table public.notes   enable row level security;
alter table public.folders enable row level security;

drop policy if exists "own notes"   on public.notes;
drop policy if exists "own folders" on public.folders;

create policy "own notes" on public.notes
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "own folders" on public.folders
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Indexes for speed
create index if not exists notes_user_updated_idx
  on public.notes (user_id, updated_at desc);
create index if not exists folders_user_idx
  on public.folders (user_id);

-- The app subscribes to postgres_changes on public.notes. For that to work the table must be
-- in the supabase_realtime publication (run once; fails harmlessly if it is already there):
-- alter publication supabase_realtime add table public.notes;
