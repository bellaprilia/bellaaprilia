-- =====================================================================
-- Skema database situs Bella Aprilia
-- Jalankan sekali di Supabase: Dashboard → SQL Editor → New query → tempel → Run
-- =====================================================================

-- ---------- Admin ----------
create table if not exists public.admins (
  email text primary key
);

-- true kalau pengguna yang sedang login terdaftar sebagai admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ---------- Konten ----------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content text,
  category text,
  cover_url text,
  published boolean not null default false,
  published_at timestamptz default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text,
  year text,
  summary text,
  content text,
  cover_url text,
  link_url text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text,
  url text,
  cta text default 'Buka',
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.recommendations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  description text,
  image_url text,
  affiliate_url text,
  platform text,
  price_label text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text,
  cover_url text,
  review text,
  rating int check (rating between 1 and 10),
  link_url text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  message text not null check (char_length(message) between 1 and 5000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- Keamanan (Row Level Security) ----------
alter table public.admins          enable row level security;
alter table public.posts           enable row level security;
alter table public.portfolio       enable row level security;
alter table public.resources       enable row level security;
alter table public.recommendations enable row level security;
alter table public.books           enable row level security;
alter table public.messages        enable row level security;

-- admins: hanya admin yang boleh melihat daftar admin
drop policy if exists "admins dibaca admin" on public.admins;
create policy "admins dibaca admin" on public.admins for select using (public.is_admin());

-- Konten: publik membaca yang terbit, admin bebas mengelola
do $$
declare t text;
begin
  foreach t in array array['posts','portfolio','resources','recommendations','books'] loop
    execute format('drop policy if exists "publik membaca yang terbit" on public.%I', t);
    execute format('create policy "publik membaca yang terbit" on public.%I for select using (published or public.is_admin())', t);
    execute format('drop policy if exists "admin mengelola" on public.%I', t);
    execute format('create policy "admin mengelola" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Pesan: siapa pun boleh mengirim, hanya admin yang boleh membaca/mengubah/menghapus
drop policy if exists "siapa pun boleh mengirim pesan" on public.messages;
create policy "siapa pun boleh mengirim pesan" on public.messages for insert with check (true);
drop policy if exists "admin membaca pesan" on public.messages;
create policy "admin membaca pesan" on public.messages for select using (public.is_admin());
drop policy if exists "admin mengubah pesan" on public.messages;
create policy "admin mengubah pesan" on public.messages for update using (public.is_admin());
drop policy if exists "admin menghapus pesan" on public.messages;
create policy "admin menghapus pesan" on public.messages for delete using (public.is_admin());

-- ---------- Penyimpanan gambar ----------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media dibaca publik" on storage.objects;
create policy "media dibaca publik" on storage.objects
  for select using (bucket_id = 'media');
drop policy if exists "media diunggah admin" on storage.objects;
create policy "media diunggah admin" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media diubah admin" on storage.objects;
create policy "media diubah admin" on storage.objects
  for update using (bucket_id = 'media' and public.is_admin());
drop policy if exists "media dihapus admin" on storage.objects;
create policy "media dihapus admin" on storage.objects
  for delete using (bucket_id = 'media' and public.is_admin());

-- =====================================================================
-- LANGKAH TERAKHIR: daftarkan email admin (ganti dengan email login Bella)
-- =====================================================================
insert into public.admins (email) values ('bellaapriliabella37@gmail.com')
on conflict do nothing;
