-- Cards deleted in /admin/cards. Imports skip these slugs, so a weekly crawl
-- does not bring a deleted card (or deals for it) back. Admin-only table.
create table public.removed_cards (
  slug text primary key,
  name text not null,
  removed_by text not null,
  removed_at timestamptz not null default now()
);
alter table public.removed_cards enable row level security;
