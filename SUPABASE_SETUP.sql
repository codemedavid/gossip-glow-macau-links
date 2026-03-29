-- =============================================
-- GOSSIP GLOW MACAU — Supabase Setup
-- =============================================

-- 1. Reset Schema
drop table if exists links cascade;

-- 2. Create Table
create table links (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  text text not null,
  href text not null,
  icon text,
  variant text default 'primary',
  "order" integer default 0
);

-- 3. Enable RLS
alter table links enable row level security;

-- 4. Policies
create policy "Public links are viewable by everyone"
  on links for select
  to anon
  using (true);

create policy "Public can manage links"
  on links for all
  to anon
  using (true);

-- 5. Seed Data — GOSSIP GLOW MACAU Links
insert into links (text, href, icon, variant, "order") values
('WhatsApp — 09777061225', 'https://wa.me/639777061225', '', 'primary', 1),
('WhatsApp Community: GOSSIP GLOW MACAU', 'https://chat.whatsapp.com/CnCS55lP6vGGHM2m7UMtI0', '', 'primary', 2),
('TikTok — Gossip Glow Macau', 'https://tiktok.com/@yourglowbooster', '', 'social', 3),
('TikTok — Gossip Glow Macau', 'https://tiktok.com/@skin.glow.booster', '', 'social', 4),
('TikTok — Gossip Glow Macau3', 'https://www.tiktok.com/@glow.booster2', '', 'social', 5),
('Email — glowskinbooster@hotmail.com', 'mailto:glowskinbooster@hotmail.com', '', 'contact', 6);
