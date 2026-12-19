create table public.vyra_movies (
  slot smallint primary key check (slot between 1 and 10),
  id text not null unique deferrable initially deferred,
  title text not null,
  genre text not null,
  director text not null,
  rating text not null,
  duration_minutes integer not null check (duration_minutes > 0),
  release_date date not null,
  poster_url text not null,
  trailer_url text not null,
  source_url text not null,
  captured_on date not null
);

alter table public.vyra_movies enable row level security;
revoke all on table public.vyra_movies from anon, authenticated;
grant select on table public.vyra_movies to anon, authenticated;
create policy "Read the public cinema catalogue"
  on public.vyra_movies for select to anon, authenticated using (true);
