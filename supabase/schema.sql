-- Photo Yuk — skema LDR (jalankan di Supabase SQL Editor)

create table if not exists public.ldr_rooms (
  code text primary key,
  mode text not null check (mode in ('giliran', 'live')),
  frame text not null default 'polos',
  takes int not null default 4 check (takes between 1 and 4),
  color text not null default '#a0e0ef',
  caption text not null default '',
  host_name text not null default '',
  host_city text not null default '',
  partner_name text not null default '',
  partner_city text not null default '',
  host_shots jsonb not null default '[]'::jsonb,
  partner_shots jsonb not null default '[]'::jsonb,
  filter text not null default 'asli',
  filter_amount int not null default 70,
  show_date boolean not null default false,
  show_caption boolean not null default false,
  status text not null default 'host_shooting',
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '7 days')
);

create index if not exists ldr_rooms_expires_at_idx on public.ldr_rooms (expires_at);

alter table public.ldr_rooms enable row level security;

-- Wajib: izinkan role anon (publishable key di browser) akses tabel
grant usage on schema public to anon, authenticated;
grant select, insert, update on table public.ldr_rooms to anon, authenticated;

drop policy if exists "ldr_rooms_select" on public.ldr_rooms;
drop policy if exists "ldr_rooms_insert" on public.ldr_rooms;
drop policy if exists "ldr_rooms_update" on public.ldr_rooms;

-- Anon key: baca/tulis pakai kode (cukup untuk MVP tes 2 HP)
create policy "ldr_rooms_select" on public.ldr_rooms
  for select to anon, authenticated using (true);

create policy "ldr_rooms_insert" on public.ldr_rooms
  for insert to anon, authenticated with check (true);

create policy "ldr_rooms_update" on public.ldr_rooms
  for update to anon, authenticated using (true) with check (true);

-- Aktifkan Realtime (Dashboard → Database → Publications, atau jalankan:)
-- alter publication supabase_realtime add table public.ldr_rooms;

-- Opsional: hapus booth kadaluarsa (bisa dijadwalkan manual)
-- delete from public.ldr_rooms where expires_at < now();
