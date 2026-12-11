-- ===== Staff profiles & roles =====
create type public.staff_role as enum ('pending','admin','office','engineer');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role public.staff_role not null default 'pending',
  created_at timestamptz not null default now()
);

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('admin','office','engineer'));
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- first user to sign up becomes admin; everyone after is pending until approved
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email),
          case when exists (select 1 from public.profiles where role = 'admin') then 'pending'::public.staff_role else 'admin'::public.staff_role end);
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ===== Content =====
create table public.settings (key text primary key, value jsonb not null, updated_at timestamptz not null default now());

create table public.services (
  id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, icon text not null default 'solar',
  tagline text, summary text, hero_title text, body text, benefits jsonb not null default '[]', faqs jsonb not null default '[]',
  video_url text, image_url text, featured boolean not null default false, sort int not null default 0,
  published boolean not null default true, seo_title text, seo_description text, updated_at timestamptz not null default now()
);

create type public.product_category as enum ('solar_panel','mounting','battery','inverter','ev_charger','heat_pump');
create table public.products (
  id uuid primary key default gen_random_uuid(), category public.product_category not null, brand text not null, model text,
  image_url text, for_you text, why_we_fit text, warranty text, preferred boolean not null default true,
  sort int not null default 0, published boolean not null default true, updated_at timestamptz not null default now()
);

create table public.team_members (
  id uuid primary key default gen_random_uuid(), name text not null, role text, bio text, photo_url text,
  qualifications text, sort int not null default 0, published boolean not null default true
);

create table public.projects (
  id uuid primary key default gen_random_uuid(), title text not null, town text, service_slug text, system text, summary text,
  photos jsonb not null default '[]', video_url text, completed_on date, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(), slug text unique not null, title text not null, category text not null default 'Solar',
  excerpt text, body text, cover_url text, video_url text, author text,
  status text not null default 'draft' check (status in ('draft','published')), published_at timestamptz,
  seo_description text, updated_at timestamptz not null default now()
);

create table public.videos (
  id uuid primary key default gen_random_uuid(), title text not null,
  series text not null default 'explains' check (series in ('explains','install','air','team')),
  url text, cover_url text, service_slug text, featured boolean not null default true, sort int not null default 0,
  published boolean not null default true
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(), author text not null, town text,
  rating int not null default 5 check (rating between 1 and 5), body text not null, source text not null default 'Google',
  reviewed_on date, featured boolean not null default true, published boolean not null default true
);

create table public.towns (slug text primary key, name text not null, intro text, body text, published boolean not null default true, sort int not null default 0);

create table public.faqs (
  id uuid primary key default gen_random_uuid(), question text not null, answer text not null, topic text not null default 'general',
  sort int not null default 0, published boolean not null default true
);

-- ===== CRM =====
create type public.enquiry_status as enum ('new','contacted','survey_booked','quoted','won','lost');

create table public.customers (
  id uuid primary key default gen_random_uuid(), name text not null, email text, phone text, address text, postcode text,
  notes text, created_at timestamptz not null default now()
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(), postcode text not null,
  interests text[] not null default '{}', property_type text, bedrooms int, ownership text, roof_direction text, roof_shading text,
  monthly_bill text, has_solar boolean, ev_owner boolean, timeframe text, name text, email text, phone text, message text,
  source text default 'website', recommendation jsonb, status public.enquiry_status not null default 'new',
  customer_id uuid references public.customers(id) on delete set null, internal_notes text
);

create table public.price_items (
  id uuid primary key default gen_random_uuid(), category text not null default 'Solar', name text not null,
  unit text not null default 'each', unit_price numeric(10,2) not null default 0, vat_rate numeric(5,2) not null default 0,
  sort int not null default 0, active boolean not null default true
);

create sequence public.quote_number_seq start 1001;
create sequence public.invoice_number_seq start 5001;

create table public.quotes (
  id uuid primary key default gen_random_uuid(), number text unique not null default ('Q-' || nextval('public.quote_number_seq')),
  customer_id uuid references public.customers(id) on delete set null, enquiry_id uuid references public.enquiries(id) on delete set null,
  title text, status text not null default 'draft' check (status in ('draft','sent','accepted','declined')),
  items jsonb not null default '[]', subtotal numeric(10,2) not null default 0, vat numeric(10,2) not null default 0,
  total numeric(10,2) not null default 0, valid_until date, notes text, created_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(), number text unique not null default ('INV-' || nextval('public.invoice_number_seq')),
  quote_id uuid references public.quotes(id) on delete set null, customer_id uuid references public.customers(id) on delete set null,
  kind text not null default 'final' check (kind in ('deposit','stage','final')),
  status text not null default 'draft' check (status in ('draft','sent','paid','overdue')),
  items jsonb not null default '[]', subtotal numeric(10,2) not null default 0, vat numeric(10,2) not null default 0,
  total numeric(10,2) not null default 0, due_date date, paid_at timestamptz, notes text, created_at timestamptz not null default now()
);

create index on public.enquiries (status, created_at desc);
create index on public.quotes (customer_id);
create index on public.invoices (customer_id);
create index on public.enquiries (customer_id);
create index on public.quotes (enquiry_id);
create index on public.invoices (quote_id);

-- ===== RLS =====
alter table public.profiles enable row level security;
alter table public.settings enable row level security;
alter table public.services enable row level security;
alter table public.products enable row level security;
alter table public.team_members enable row level security;
alter table public.projects enable row level security;
alter table public.posts enable row level security;
alter table public.videos enable row level security;
alter table public.reviews enable row level security;
alter table public.towns enable row level security;
alter table public.faqs enable row level security;
alter table public.customers enable row level security;
alter table public.enquiries enable row level security;
alter table public.price_items enable row level security;
alter table public.quotes enable row level security;
alter table public.invoices enable row level security;

create policy "profiles read own or admin" on public.profiles for select using (id = (select auth.uid()) or public.is_admin());
create policy "profiles admin update" on public.profiles for update using (public.is_admin());

create policy "settings public read" on public.settings for select using (key not like 'private_%' or public.is_staff());
create policy "settings staff write" on public.settings for all using (public.is_staff()) with check (public.is_staff());
create policy "services read" on public.services for select using (published or public.is_staff());
create policy "services staff" on public.services for all using (public.is_staff()) with check (public.is_staff());
create policy "products read" on public.products for select using (published or public.is_staff());
create policy "products staff" on public.products for all using (public.is_staff()) with check (public.is_staff());
create policy "team read" on public.team_members for select using (published or public.is_staff());
create policy "team staff" on public.team_members for all using (public.is_staff()) with check (public.is_staff());
create policy "projects read" on public.projects for select using (published or public.is_staff());
create policy "projects staff" on public.projects for all using (public.is_staff()) with check (public.is_staff());
create policy "posts read" on public.posts for select using (status = 'published' or public.is_staff());
create policy "posts staff" on public.posts for all using (public.is_staff()) with check (public.is_staff());
create policy "videos read" on public.videos for select using (published or public.is_staff());
create policy "videos staff" on public.videos for all using (public.is_staff()) with check (public.is_staff());
create policy "reviews read" on public.reviews for select using (published or public.is_staff());
create policy "reviews staff" on public.reviews for all using (public.is_staff()) with check (public.is_staff());
create policy "towns read" on public.towns for select using (published or public.is_staff());
create policy "towns staff" on public.towns for all using (public.is_staff()) with check (public.is_staff());
create policy "faqs read" on public.faqs for select using (published or public.is_staff());
create policy "faqs staff" on public.faqs for all using (public.is_staff()) with check (public.is_staff());

create policy "customers staff" on public.customers for all using (public.is_staff()) with check (public.is_staff());
create policy "enquiries staff" on public.enquiries for all using (public.is_staff()) with check (public.is_staff());
create policy "enquiries public insert" on public.enquiries for insert to anon, authenticated
  with check (status = 'new' and customer_id is null and internal_notes is null and char_length(postcode) between 5 and 8);
create policy "price items staff" on public.price_items for all using (public.is_staff()) with check (public.is_staff());
create policy "quotes staff" on public.quotes for all using (public.is_staff()) with check (public.is_staff());
create policy "invoices staff" on public.invoices for all using (public.is_staff()) with check (public.is_staff());

-- ===== Storage for photos, video and documents =====
insert into storage.buckets (id, name, public) values ('media','media', true) on conflict do nothing;
create policy "media staff upload" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_staff());
create policy "media staff update" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_staff());
create policy "media staff delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_staff());
