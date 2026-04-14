-- LAND-FI schema: run in Supabase SQL editor or via CLI
-- Requires pgcrypto for gen_random_uuid()

create extension if not exists "pgcrypto";

-- Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  name text,
  user_type text check (user_type in ('individual', 'corporate', 'investor')) default 'individual',
  kyc_verified boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  location text,
  jimok text,
  area_m2 numeric,
  expected_compensation numeric,
  mortgage_amount numeric default 0,
  safety_buffer_rate numeric default 0.3,
  project_stage text,
  bank_name text,
  owner_type text check (owner_type in ('individual', 'corporate')) default 'individual',
  created_at timestamptz default now()
);

create table if not exists public.tokens (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets (id) on delete cascade,
  contract_address text,
  total_supply numeric,
  issue_limit numeric,
  annual_yield numeric,
  status text default 'draft',
  created_at timestamptz default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  token_id uuid not null references public.tokens (id) on delete cascade,
  investor_id uuid not null references public.profiles (id) on delete cascade,
  tx_type text not null,
  amount numeric not null,
  tx_hash text,
  created_at timestamptz default now()
);

create table if not exists public.bundles (
  id uuid primary key default gen_random_uuid(),
  asset_ids uuid[] not null default '{}',
  total_amount numeric default 0,
  individual_discount numeric default 0.12,
  bundle_discount numeric default 0.04,
  status text default 'collecting',
  created_at timestamptz default now()
);

create table if not exists public.prospects (
  id uuid primary key default gen_random_uuid(),
  location text,
  priority text check (priority in ('tier1', 'tier2', 'tier3')) default 'tier2',
  is_corporate boolean default false,
  has_mortgage boolean default false,
  bank_name text,
  contact_status text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.assets enable row level security;
alter table public.tokens enable row level security;
alter table public.transactions enable row level security;
alter table public.bundles enable row level security;
alter table public.prospects enable row level security;

-- Profiles: users manage own row
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

-- Assets: owner only
create policy "assets_select_own" on public.assets
  for select using (auth.uid() = user_id);
create policy "assets_mutate_own" on public.assets
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Tokens: via asset ownership
create policy "tokens_select_asset_owner" on public.tokens
  for select using (
    exists (
      select 1 from public.assets a
      where a.id = tokens.asset_id and a.user_id = auth.uid()
    )
  );

-- Transactions: investor sees own; issuers could be extended later
create policy "tx_select_investor" on public.transactions
  for select using (auth.uid() = investor_id);
create policy "tx_insert_investor" on public.transactions
  for insert with check (auth.uid() = investor_id);

-- Bundles: authenticated users (adjust for production orchestration / Edge Functions)
create policy "bundles_select_authenticated" on public.bundles
  for select using (auth.role() = 'authenticated');
create policy "bundles_insert_authenticated" on public.bundles
  for insert with check (auth.role() = 'authenticated');
create policy "bundles_update_authenticated" on public.bundles
  for update using (auth.role() = 'authenticated');

-- Prospects: internal — lock down; allow authenticated read for demo app
create policy "prospects_select_authenticated" on public.prospects
  for select using (auth.role() = 'authenticated');

-- Trigger: create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)));
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
