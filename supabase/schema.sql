-- =============================================
-- PAZAR NAPICAKSIN? - Veritabanı Şeması
-- Supabase SQL Editor'a yapıştır ve çalıştır
-- =============================================

-- Uzantılar
create extension if not exists "uuid-ossp";
create extension if not exists "postgis"; -- konum sorguları için

-- =============================================
-- KULLANICILAR
-- =============================================

create table public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  phone text unique,
  email text unique,
  username text unique not null,
  full_name text not null default '',
  avatar_url text,
  bio text default '',
  is_18_plus boolean default false,
  is_verified boolean default false,
  followers_count integer default 0,
  following_count integer default 0,
  posts_count integer default 0,
  created_at timestamptz default now()
);

create table public.user_preferences (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade unique,
  food_types text[] default '{}',
  activities text[] default '{}',
  dietary_restrictions text[] default '{}',
  budget_level text default 'moderate' check (budget_level in ('budget', 'moderate', 'premium')),
  group_type text default 'solo' check (group_type in ('solo', 'couple', 'friends', 'family')),
  preferred_plan_duration text default 'full_day' check (preferred_plan_duration in ('half_day', 'full_day')),
  wake_time time default '08:00',
  updated_at timestamptz default now()
);

create table public.user_behavior (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade,
  venue_id uuid, -- FK sonra ekleniyor (venues tablosu henüz yok)
  action text check (action in ('visited', 'liked', 'skipped', 'saved')),
  created_at timestamptz default now()
);

create table public.follows (
  follower_id uuid references public.users(id) on delete cascade,
  following_id uuid references public.users(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (follower_id, following_id),
  check (follower_id != following_id)
);

-- =============================================
-- ŞEHİRLER
-- =============================================

create table public.cities (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  country text not null default 'Turkey',
  timezone text not null default 'Europe/Istanbul',
  is_active boolean default true
);

insert into public.cities (name, country, timezone) values
  ('İstanbul', 'Turkey', 'Europe/Istanbul'),
  ('Ankara', 'Turkey', 'Europe/Istanbul'),
  ('İzmir', 'Turkey', 'Europe/Istanbul');

-- =============================================
-- MEKAN KATEGORİLERİ
-- =============================================

create table public.venue_categories (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text unique not null,
  icon text not null,
  parent_id uuid references public.venue_categories(id)
);

insert into public.venue_categories (name, slug, icon) values
  ('Kafe', 'cafe', '☕'),
  ('Restoran', 'restaurant', '🍽️'),
  ('Bar', 'bar', '🍸'),
  ('Müze', 'museum', '🏛️'),
  ('Park & Bahçe', 'park', '🌿'),
  ('Galeri', 'gallery', '🎨'),
  ('Aktivite', 'activity', '🎯'),
  ('Alışveriş', 'shopping', '🛍️'),
  ('Gece Hayatı', 'nightlife', '🎵'),
  ('Wellness', 'wellness', '🧘'),
  ('Spor', 'sports', '⚽'),
  ('Diğer', 'other', '📍');

-- =============================================
-- MEKANLAR
-- =============================================

create table public.venues (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text default '',
  city_id uuid references public.cities(id),
  category_id uuid references public.venue_categories(id),
  latitude double precision not null,
  longitude double precision not null,
  address text default '',
  phone text,
  website text,
  google_place_id text,
  price_level text default 'moderate' check (price_level in ('budget', 'moderate', 'premium')),
  is_indoor boolean default true,
  is_outdoor boolean default false,
  is_18_plus boolean default false,
  is_halal boolean default false,
  is_vegetarian_friendly boolean default false,
  is_vegan_friendly boolean default false,
  is_gluten_free_friendly boolean default false,
  suitable_for text[] default '{"solo","couple","friends","family"}',
  best_time_of_day text[] default '{"morning","afternoon","evening"}',
  tags text[] default '{}',
  status text default 'pending' check (status in ('active', 'pending', 'inactive')),
  submitted_by uuid references public.users(id),
  is_promoted boolean default false,
  promoted_until timestamptz,
  photos text[] default '{}',
  average_rating double precision default 0,
  review_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Konum indexi (yakınlık sorguları için)
create index venues_location_idx on public.venues using btree (latitude, longitude);
create index venues_city_idx on public.venues (city_id);
create index venues_status_idx on public.venues (status);

-- Mekan saatleri
create table public.venue_hours (
  id uuid default uuid_generate_v4() primary key,
  venue_id uuid references public.venues(id) on delete cascade,
  day_of_week smallint check (day_of_week between 0 and 6), -- 0=Pazartesi
  open_time time,
  close_time time,
  is_closed boolean default false
);

-- Özel kapanma günleri (Ramazan, tatiller, vb.)
create table public.venue_special_closures (
  id uuid default uuid_generate_v4() primary key,
  venue_id uuid references public.venues(id) on delete cascade, -- null = tüm mekanlar
  closure_date date not null,
  reason text
);

-- user_behavior FK şimdi ekle
alter table public.user_behavior
  add constraint user_behavior_venue_fk
  foreign key (venue_id) references public.venues(id) on delete set null;

-- =============================================
-- PLANLAR
-- =============================================

create table public.plans (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade,
  title text not null,
  plan_date date not null,
  duration text default 'full_day' check (duration in ('half_day', 'full_day')),
  weather_condition text default '',
  is_edited boolean default false,
  created_at timestamptz default now()
);

create index plans_user_date_idx on public.plans (user_id, plan_date desc);

create table public.plan_items (
  id uuid default uuid_generate_v4() primary key,
  plan_id uuid references public.plans(id) on delete cascade,
  venue_id uuid references public.venues(id) on delete set null,
  order_index smallint not null,
  time_slot text check (time_slot in ('morning', 'afternoon', 'evening', 'night')),
  estimated_time text default '',
  description text default '',
  activity_type text default 'venue_visit' check (activity_type in ('venue_visit', 'route', 'activity')),
  route_data jsonb,
  created_at timestamptz default now()
);

-- =============================================
-- POSTLAR & SOSYAL
-- =============================================

create table public.posts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade,
  venue_id uuid references public.venues(id) on delete set null,
  plan_id uuid references public.plans(id) on delete set null,
  caption text default '',
  photos text[] default '{}',
  is_check_in boolean default false,
  likes_count integer default 0,
  comments_count integer default 0,
  created_at timestamptz default now()
);

create index posts_user_idx on public.posts (user_id, created_at desc);
create index posts_venue_idx on public.posts (venue_id, created_at desc);

create table public.post_likes (
  post_id uuid references public.posts(id) on delete cascade,
  user_id uuid references public.users(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (post_id, user_id)
);

create table public.post_comments (
  id uuid default uuid_generate_v4() primary key,
  post_id uuid references public.posts(id) on delete cascade,
  user_id uuid references public.users(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

-- =============================================
-- BİLDİRİMLER
-- =============================================

create table public.notifications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade,
  type text check (type in ('plan_ready', 'new_follower', 'post_like', 'post_comment')),
  data jsonb default '{}',
  is_read boolean default false,
  created_at timestamptz default now()
);

create index notifications_user_idx on public.notifications (user_id, is_read, created_at desc);

-- =============================================
-- MEKAN ÖNERİLERİ (kullanıcıdan)
-- =============================================

create table public.venue_suggestions (
  id uuid default uuid_generate_v4() primary key,
  submitted_by uuid references public.users(id) on delete set null,
  name text not null,
  category_id uuid references public.venue_categories(id),
  city_id uuid references public.cities(id),
  description text default '',
  address text default '',
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reviewed_by uuid references public.users(id),
  created_at timestamptz default now()
);

-- =============================================
-- ÖNE ÇIKARILAN MEKANLAR (iş modeli)
-- =============================================

create table public.promoted_venues (
  id uuid default uuid_generate_v4() primary key,
  venue_id uuid references public.venues(id) on delete cascade,
  start_date date not null,
  end_date date not null,
  promotion_type text default 'featured' check (promotion_type in ('featured', 'priority')),
  created_at timestamptz default now()
);

-- =============================================
-- TRIGGER: followers/following sayaçları
-- =============================================

create or replace function update_follow_counts()
returns trigger as $$
begin
  if TG_OP = 'INSERT' then
    update public.users set following_count = following_count + 1 where id = NEW.follower_id;
    update public.users set followers_count = followers_count + 1 where id = NEW.following_id;
  elsif TG_OP = 'DELETE' then
    update public.users set following_count = following_count - 1 where id = OLD.follower_id;
    update public.users set followers_count = followers_count - 1 where id = OLD.following_id;
  end if;
  return null;
end;
$$ language plpgsql;

create trigger follow_counts_trigger
after insert or delete on public.follows
for each row execute function update_follow_counts();

-- =============================================
-- TRIGGER: post sayacı
-- =============================================

create or replace function update_post_count()
returns trigger as $$
begin
  if TG_OP = 'INSERT' then
    update public.users set posts_count = posts_count + 1 where id = NEW.user_id;
  elsif TG_OP = 'DELETE' then
    update public.users set posts_count = posts_count - 1 where id = OLD.user_id;
  end if;
  return null;
end;
$$ language plpgsql;

create trigger post_count_trigger
after insert or delete on public.posts
for each row execute function update_post_count();

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================

-- users
alter table public.users enable row level security;
create policy "Herkes profil görebilir" on public.users for select using (true);
create policy "Kullanıcı kendi profilini güncelleyebilir" on public.users for update using (auth.uid() = id);

-- user_preferences
alter table public.user_preferences enable row level security;
create policy "Kendi tercihlerini görebilir" on public.user_preferences for select using (auth.uid() = user_id);
create policy "Kendi tercihlerini güncelleyebilir" on public.user_preferences for all using (auth.uid() = user_id);

-- venues
alter table public.venues enable row level security;
create policy "Herkes aktif mekanları görebilir" on public.venues for select using (status = 'active');

-- posts
alter table public.posts enable row level security;
create policy "Herkes postları görebilir" on public.posts for select using (true);
create policy "Giriş yapan post atabilir" on public.posts for insert with check (auth.uid() = user_id);
create policy "Kendi postunu silebilir" on public.posts for delete using (auth.uid() = user_id);

-- post_likes
alter table public.post_likes enable row level security;
create policy "Herkes beğenileri görebilir" on public.post_likes for select using (true);
create policy "Giriş yapan beğenebilir" on public.post_likes for insert with check (auth.uid() = user_id);
create policy "Kendi beğenisini kaldırabilir" on public.post_likes for delete using (auth.uid() = user_id);

-- post_comments
alter table public.post_comments enable row level security;
create policy "Herkes yorumları görebilir" on public.post_comments for select using (true);
create policy "Giriş yapan yorum yapabilir" on public.post_comments for insert with check (auth.uid() = user_id);
create policy "Kendi yorumunu silebilir" on public.post_comments for delete using (auth.uid() = user_id);

-- plans
alter table public.plans enable row level security;
create policy "Kendi planlarını görebilir" on public.plans for select using (auth.uid() = user_id);
create policy "Kendi planlarını yönetebilir" on public.plans for all using (auth.uid() = user_id);

-- follows
alter table public.follows enable row level security;
create policy "Herkes takip listesini görebilir" on public.follows for select using (true);
create policy "Giriş yapan takip edebilir" on public.follows for insert with check (auth.uid() = follower_id);
create policy "Takibi bırakabilir" on public.follows for delete using (auth.uid() = follower_id);

-- notifications
alter table public.notifications enable row level security;
create policy "Kendi bildirimlerini görebilir" on public.notifications for select using (auth.uid() = user_id);
create policy "Kendi bildirimlerini güncelleyebilir" on public.notifications for update using (auth.uid() = user_id);
