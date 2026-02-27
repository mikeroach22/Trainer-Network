-- Users (extends Supabase auth.users)
create table public.users (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  name        text not null,
  role        text not null default 'trainer' check (role in ('trainer', 'admin')),
  phyllo_user_id    text,
  created_at  timestamptz not null default now()
);

-- Campaigns
create table public.campaigns (
  id                    uuid primary key default gen_random_uuid(),
  brand_name            text not null,
  product_name          text not null,
  tier                  text not null check (tier in ('tier1', 'tier2')),
  description           text,
  messaging_guidelines  text,
  required_post_count   int not null default 1,
  required_ftc_language text,
  bundle_product_id     text,
  start_date            date not null,
  end_date              date not null,
  payout_per_trainer    numeric(10,2) not null,
  commission_rate       numeric(5,4) not null,
  reach_target          int,
  trackdesk_offer_id    text not null,
  status                text not null default 'draft' check (status in ('draft', 'active', 'closed')),
  created_at            timestamptz not null default now()
);

-- Trainer Campaigns (join table + status tracker)
create table public.trainer_campaigns (
  id                      uuid primary key default gen_random_uuid(),
  trainer_id              uuid not null references public.users(id) on delete cascade,
  campaign_id             uuid not null references public.campaigns(id) on delete cascade,
  status                  text not null default 'invited' check (
                            status in ('invited','accepted','declined','active','completed','non_compliant')
                          ),

  -- Phyllo
  phyllo_account_id       text,
  social_platform         text check (social_platform in ('instagram', 'tiktok')),
  follower_count          int,

  -- Trackdesk
  trackdesk_affiliate_id  text,
  tracking_link           text,

  -- Compliance
  contract_signed         boolean not null default false,
  ftc_acknowledged        boolean not null default false,
  post_compliant          boolean not null default false,

  -- Payouts
  flat_fee_paid           boolean not null default false,
  commission_paid         boolean not null default false,
  total_earnings          numeric(10,2) not null default 0,

  accepted_at             timestamptz,
  completed_at            timestamptz,
  updated_at              timestamptz not null default now(),

  unique (trainer_id, campaign_id)
);

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trainer_campaigns_updated_at
  before update on public.trainer_campaigns
  for each row execute function update_updated_at();

-- Row Level Security
alter table public.users enable row level security;
alter table public.campaigns enable row level security;
alter table public.trainer_campaigns enable row level security;

-- Users: read/write own row; admins read all
create policy "users_own" on public.users
  for all using (auth.uid() = id);

create policy "users_admin_read" on public.users
  for select using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Campaigns: anyone authenticated can read; only admins write
create policy "campaigns_read" on public.campaigns
  for select using (auth.role() = 'authenticated');

create policy "campaigns_admin_write" on public.campaigns
  for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );

-- Trainer campaigns: trainer reads/updates own rows; admins do everything
create policy "tc_trainer_read" on public.trainer_campaigns
  for select using (trainer_id = auth.uid());

create policy "tc_trainer_update" on public.trainer_campaigns
  for update using (trainer_id = auth.uid());

create policy "tc_admin_all" on public.trainer_campaigns
  for all using (
    exists (select 1 from public.users where id = auth.uid() and role = 'admin')
  );
