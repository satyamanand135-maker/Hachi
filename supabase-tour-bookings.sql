create extension if not exists pgcrypto;

create table if not exists public.tour_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  route text not null,
  departing_date date,
  returning_date date,
  days integer,
  travelers integer not null default 1,
  starting_point text,
  address text,
  budget text,
  interests text,
  status text not null default 'new'
);

alter table public.tour_bookings enable row level security;

grant usage on schema public to anon;
grant insert on public.tour_bookings to anon;

drop policy if exists "Anyone can create tour bookings" on public.tour_bookings;
drop policy if exists "Authenticated users can read tour bookings" on public.tour_bookings;

create policy "Anyone can create tour bookings"
on public.tour_bookings
for insert
to anon, authenticated
with check (true);

create policy "Authenticated users can read tour bookings"
on public.tour_bookings
for select
to authenticated
using (true);
