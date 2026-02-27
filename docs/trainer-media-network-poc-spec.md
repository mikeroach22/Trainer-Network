# Bright.Blue — Trainer Media Network POC
## Full Technical Specification for Cursor

---

## What You're Building

A proof-of-concept to validate the core Phyllo + Trackdesk + Supabase integration loop before committing to the full production build. Two deliverables:

1. **Admin Web Dashboard** — Next.js 14 app. Creates campaigns, assigns trainers, views Phyllo post tracking data and Trackdesk sales/click data per trainer.
2. **iOS Trainer App** — React Native (Expo) app. A trainer logs in, sees campaign invites, accepts, connects Instagram/TikTok via Phyllo SDK, receives a Trackdesk tracking link, views their earnings.

This is a POC — not production. No Adyen payments, no push notifications, no full compliance flow. Just the core integration loop working end-to-end.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Admin Dashboard | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Trainer App | React Native, Expo SDK 51, TypeScript |
| Backend / DB / Auth | Supabase (Postgres + Auth + Realtime + Edge Functions) |
| Social connection + post tracking | Phyllo API + `react-native-phyllo-connect` SDK |
| Sales attribution + tracking links | Trackdesk REST API |
| Payments | Skipped for POC |
| State management (app) | Zustand |
| State management (dashboard) | React Query + Supabase client |

---

## Credentials Needed (set as env vars before building)

```
# Supabase (from supabase.com → project → Settings → API)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=        # for server-side admin operations

# Phyllo (from app.getphyllo.com → Settings → API Keys)
PHYLLO_CLIENT_ID=
PHYLLO_CLIENT_SECRET=
NEXT_PUBLIC_PHYLLO_ENV=sandbox    # or production

# Trackdesk (from Trackdesk dashboard → Settings → API Access)
TRACKDESK_API_TOKEN=              # Personal access token
TRACKDESK_OFFER_ID=               # Default offer ID from Trackdesk dashboard

# Expo (trainer app)
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
EXPO_PUBLIC_PHYLLO_ENV=sandbox
```

---

## Folder Structure

```
brightblue-poc/
├── admin-dashboard/               # Next.js app
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx               # redirect to /campaigns
│   │   ├── campaigns/
│   │   │   ├── page.tsx           # campaign list
│   │   │   ├── new/page.tsx       # create campaign form
│   │   │   └── [id]/page.tsx      # campaign detail with tabs
│   │   └── api/
│   │       ├── campaigns/route.ts
│   │       ├── trainers/
│   │       │   ├── invite/route.ts
│   │       │   └── [id]/create-affiliate/route.ts
│   │       ├── phyllo/
│   │       │   ├── sdk-token/route.ts
│   │       │   ├── accounts/route.ts
│   │       │   └── content/route.ts
│   │       └── trackdesk/
│   │           ├── affiliate/route.ts
│   │           └── conversions/route.ts
│   ├── lib/
│   │   ├── supabase.ts            # server-side client (service role)
│   │   ├── supabase-browser.ts    # browser client (anon key)
│   │   ├── phyllo.ts
│   │   └── trackdesk.ts
│   └── components/
│       ├── CampaignTable.tsx
│       ├── TrainerStatusTable.tsx
│       ├── PhylloDataTable.tsx
│       └── TrackdeskDataTable.tsx
│
├── trainer-app/                   # Expo app
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── (auth)/
│   │   │   ├── login.tsx
│   │   │   └── register.tsx
│   │   └── (tabs)/
│   │       ├── campaigns.tsx
│   │       ├── earnings.tsx
│   │       └── profile.tsx
│   ├── components/
│   │   ├── CampaignCard.tsx
│   │   ├── PhylloConnectButton.tsx
│   │   └── EarningsCard.tsx
│   ├── lib/
│   │   ├── supabase.ts            # Expo Supabase client
│   │   ├── phylloService.ts
│   │   └── store.ts               # Zustand store
│   └── hooks/
│       ├── useCampaigns.ts
│       └── usePhylloAccounts.ts
│
└── supabase/
    └── migrations/
        └── 001_initial_schema.sql
```

---

## Database Schema (Postgres via Supabase)

Run this as your first migration in `supabase/migrations/001_initial_schema.sql`:

```sql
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
  bundle_product_id     text,              -- tier2 only
  start_date            date not null,
  end_date              date not null,
  payout_per_trainer    numeric(10,2) not null,
  commission_rate       numeric(5,4) not null,  -- e.g. 0.0800 for 8%
  reach_target          int,
  trackdesk_offer_id    text not null,
  status                text not null default 'draft' check (status in ('draft', 'active', 'closed')),
  created_at            timestamptz not null default now()
);

-- Trainer Campaigns (the join table + status tracker)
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
```

---

## Supabase Client Setup

```typescript
// admin-dashboard/lib/supabase.ts  — server-side (service role, bypasses RLS)
import { createClient } from '@supabase/supabase-js'

export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// admin-dashboard/lib/supabase-browser.ts  — browser-side (anon key, respects RLS)
import { createBrowserClient } from '@supabase/ssr'

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// trainer-app/lib/supabase.ts  — Expo client
import { createClient } from '@supabase/supabase-js'
import AsyncStorage from '@react-native-async-storage/async-storage'

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false
    }
  }
)
```

---

## API Routes — Admin Dashboard

### `POST /api/campaigns`
```typescript
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: Request) {
  const body = await req.json()
  const { data, error } = await supabaseAdmin
    .from('campaigns')
    .insert(body)
    .select()
    .single()
  if (error) return Response.json({ error }, { status: 500 })
  return Response.json(data)
}
```

### `GET /api/campaigns`
```typescript
const { data } = await supabaseAdmin
  .from('campaigns')
  .select('*, trainer_campaigns(count)')
  .order('created_at', { ascending: false })
```

### `GET /api/campaigns/[id]`
```typescript
// Single campaign + all trainer_campaigns joined with user data
const { data } = await supabaseAdmin
  .from('campaigns')
  .select(`
    *,
    trainer_campaigns (
      *,
      users ( id, name, email )
    )
  `)
  .eq('id', id)
  .single()
```

### `POST /api/trainers/invite`
```typescript
const { data: user } = await supabaseAdmin
  .from('users')
  .select('id')
  .eq('email', trainerEmail)
  .single()

await supabaseAdmin.from('trainer_campaigns').insert({
  trainer_id: user.id,
  campaign_id: campaignId,
  status: 'invited'
})
```

> Note: trainer must already have an account. For POC, invite by email — if no account exists, return an error telling the admin the trainer needs to register first.

### `POST /api/trainers/[id]/create-affiliate`
```typescript
// lib/trackdesk.ts

const TRACKDESK_BASE = 'https://api.trackdesk.com'  // confirm from developers.trackdesk.com

const authHeader = () => ({
  'Authorization': `Bearer ${process.env.TRACKDESK_API_TOKEN}`,
  'Content-Type': 'application/json'
})

export async function createAffiliate(trainer: {
  name: string
  email: string
  trainerId: string
}) {
  const res = await fetch(`${TRACKDESK_BASE}/api/node/affiliates/v1/register-with-user`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({
      email: trainer.email,
      name: trainer.name,
      password: crypto.randomUUID(),
      publicId: trainer.trainerId,
      status: 'ACCOUNT_STATUS_ENABLED',
      shouldSendWelcomeEmail: false
    })
  })
  if (!res.ok) throw new Error(`Trackdesk create affiliate failed: ${res.status}`)
  const data = await res.json()
  return data.id
}

export async function buildTrackingLink(affiliateId: string, offerId: string) {
  const res = await fetch(`${TRACKDESK_BASE}/api/node/tracking-links/v1/build`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({
      sourceId: affiliateId,
      offerId: offerId,
      target: 'direct'
    })
  })
  if (!res.ok) throw new Error(`Trackdesk build link failed: ${res.status}`)
  const data = await res.json()
  return data.linkUrl
}
```

Route:
```typescript
// app/api/trainers/[id]/create-affiliate/route.ts
export async function POST(req: Request, { params }: { params: { id: string } }) {
  // Get trainer_campaign + campaign in one query
  const { data: tc } = await supabaseAdmin
    .from('trainer_campaigns')
    .select('*, campaigns(*), users(name, email)')
    .eq('id', params.id)
    .single()

  const affiliateId = await createAffiliate({
    name: tc.users.name,
    email: tc.users.email,
    trainerId: tc.trainer_id
  })

  const trackingLink = await buildTrackingLink(affiliateId, tc.campaigns.trackdesk_offer_id)

  await supabaseAdmin
    .from('trainer_campaigns')
    .update({ trackdesk_affiliate_id: affiliateId, tracking_link: trackingLink })
    .eq('id', params.id)

  return Response.json({ affiliateId, trackingLink })
}
```

### `POST /api/phyllo/sdk-token`
```typescript
// lib/phyllo.ts
export const PHYLLO_BASE = process.env.NEXT_PUBLIC_PHYLLO_ENV === 'sandbox'
  ? 'https://api.sandbox.getphyllo.com/v1'
  : 'https://api.getphyllo.com/v1'

export const phylloAuth = () => ({
  Authorization: `Basic ${Buffer.from(
    `${process.env.PHYLLO_CLIENT_ID}:${process.env.PHYLLO_CLIENT_SECRET}`
  ).toString('base64')}`,
  'Content-Type': 'application/json'
})

// Route
export async function POST(req: Request) {
  const { userId, userName } = await req.json()

  // Create Phyllo user (idempotent)
  const userRes = await fetch(`${PHYLLO_BASE}/users`, {
    method: 'POST',
    headers: phylloAuth(),
    body: JSON.stringify({ name: userName, external_id: userId })
  })
  const { id: phylloUserId } = await userRes.json()

  // Get short-lived SDK token
  const tokenRes = await fetch(`${PHYLLO_BASE}/sdk-tokens`, {
    method: 'POST',
    headers: phylloAuth(),
    body: JSON.stringify({
      user_id: phylloUserId,
      products: ['IDENTITY', 'IDENTITY.AUDIENCE', 'ENGAGEMENT']
    })
  })
  const { sdk_token } = await tokenRes.json()

  // Persist phyllo_user_id on the user row
  await supabaseAdmin
    .from('users')
    .update({ phyllo_user_id: phylloUserId })
    .eq('id', userId)

  return Response.json({ phylloUserId, sdkToken: sdk_token })
}
```

### `GET /api/phyllo/accounts?phylloUserId=xxx`
```typescript
export async function getAccounts(phylloUserId: string) {
  const res = await fetch(`${PHYLLO_BASE}/accounts?user_id=${phylloUserId}`, {
    headers: phylloAuth()
  })
  return res.json()
  // { data: [{ id, work_platform: { name }, status, follower_count }] }
}
```

### `GET /api/phyllo/content?accountId=xxx`
```typescript
export async function getContent(accountId: string) {
  const res = await fetch(
    `${PHYLLO_BASE}/social/contents?account_id=${accountId}&limit=20`,
    { headers: phylloAuth() }
  )
  return res.json()
  // { data: [{ id, type, url, published_at, engagement: { like_count, comment_count, share_count, view_count, reach, impressions } }] }
}
```

### `GET /api/trackdesk/conversions?affiliateId=xxx`
```typescript
export async function getConversions(affiliateId: string) {
  // Confirm exact path from developers.trackdesk.com
  const res = await fetch(
    `${TRACKDESK_BASE}/api/node/reporting/v1/conversions?affiliateId=${affiliateId}`,
    { headers: authHeader() }
  )
  return res.json()
  // Expected: { click_count, conversion_count, commission_total }
}
```

---

## Admin Dashboard — UI Screens

### 1. Campaigns List (`/campaigns`)
Fetches via Supabase client with joined trainer count. Columns: Brand/Product, Tier, Status, Trainers, Reach, Revenue, Dates, View button.

### 2. Create Campaign (`/campaigns/new`)
Fields: Brand Name, Product Name, Tier, Description, Messaging Guidelines, Required Post Count, FTC Language, Bundle Product ID (Tier 2 only), **Trackdesk Offer ID**, Start/End Date, Payout Per Trainer, Commission Rate, Reach Target.

### 3. Campaign Detail (`/campaigns/[id]`)

KPI row: Trainers accepted/invited, Total reach, Total engagement, Clicks, Orders, Revenue.

**Tab 1 — Trainer Status**
Single Supabase query using the join:
```typescript
const { data } = await supabase
  .from('trainer_campaigns')
  .select('*, users(name, email)')
  .eq('campaign_id', campaignId)
```
Table: Trainer | Status | Tracking Link | Posts | Reach | Engagement | Clicks | Sales | Payout

"Invite Trainer" modal → `POST /api/trainers/invite`
"Generate Link" per trainer → `POST /api/trainers/[id]/create-affiliate`

**Tab 2 — Phyllo: Post Tracking**
For each trainer with a `phyllo_user_id`, fetches accounts then content.
Table: Trainer | Platform | Followers | Posts | Reach | Impressions | Eng Rate

**Tab 3 — Trackdesk: Sales**
For each trainer with a `trackdesk_affiliate_id`, fetches conversions.
Table: Trainer | Tracking Link | Clicks | Orders | Revenue | Commission | Payout Status

---

## Trainer App — Screens

### Auth
```typescript
// register.tsx
const { data, error } = await supabase.auth.signUp({ email, password })
// Then insert into public.users
await supabase.from('users').insert({
  id: data.user!.id,
  email,
  name,
  role: 'trainer'
})

// login.tsx
await supabase.auth.signInWithPassword({ email, password })
```

### Campaigns Tab
```typescript
// Real-time subscription to trainer's campaigns
const { data } = await supabase
  .from('trainer_campaigns')
  .select('*, campaigns(*)')
  .eq('trainer_id', session.user.id)

// Real-time updates (Supabase Realtime)
supabase
  .channel('trainer_campaigns')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'trainer_campaigns',
    filter: `trainer_id=eq.${session.user.id}`
  }, (payload) => {
    // update local state
  })
  .subscribe()
```

**On Accept:**
1. `PATCH trainer_campaigns SET status='accepted', accepted_at=now() WHERE id=xxx`
2. Call `POST /api/trainers/[id]/create-affiliate` → get tracking link
3. If `users.phyllo_user_id` is null: trigger Phyllo onboarding modal
4. Show tracking link

**On Decline:** `PATCH trainer_campaigns SET status='declined'`

### Phyllo Onboarding Modal (first accept only)

Step 1 — FTC acknowledgement → `PATCH trainer_campaigns SET ftc_acknowledged=true`

Step 2 — Connect social:
```typescript
// lib/phylloService.ts
import PhylloConnect from 'react-native-phyllo-connect'

export async function initPhylloConnect(
  phylloUserId: string,
  sdkToken: string,
  onAccountConnected: (accountId: string, workPlatformId: string) => void
) {
  const phylloConnect = PhylloConnect.initialize({
    clientDisplayName: 'Bright.Blue',
    environment: process.env.EXPO_PUBLIC_PHYLLO_ENV === 'sandbox' ? 'sandbox' : 'production',
    userId: phylloUserId,
    token: sdkToken,
    workPlatformId: undefined
  })

  phylloConnect.on('accountConnected', (accountId, workPlatformId, userId) => {
    onAccountConnected(accountId, workPlatformId)
  })
  phylloConnect.on('tokenExpired', () => { /* re-fetch token and reopen */ })
  phylloConnect.on('exit', (reason) => console.log('Phyllo closed:', reason))

  phylloConnect.open()
}
```

After `onAccountConnected`:
```typescript
// Save to Supabase
await supabase
  .from('trainer_campaigns')
  .update({ phyllo_account_id: accountId, social_platform: 'instagram' })
  .eq('id', trainerCampaignId)
```

### Profile Tab
Fetches connected accounts via `/api/phyllo/accounts`. "Connect Another Account" re-triggers Phyllo SDK.

### Earnings Tab
```typescript
const { data } = await supabase
  .from('trainer_campaigns')
  .select('*, campaigns(brand_name, product_name, payout_per_trainer, commission_rate)')
  .eq('trainer_id', session.user.id)
  .in('status', ['accepted', 'active', 'completed'])
```
Shows flat fee, commission from Trackdesk, payout status, tracking link. Total balance at top.

---

## Key Integration Flows

### Flow A: Admin Creates Campaign + Generates Trainer Link
1. Admin creates campaign (includes `trackdesk_offer_id`) → Supabase insert
2. Admin invites trainer by email → Supabase insert into `trainer_campaigns`
3. Admin clicks "Generate Link":
   - `POST /affiliates/v1/register-with-user` → `affiliateId`
   - `POST /tracking-links/v1/build` → `linkUrl`
   - Supabase update: `trackdesk_affiliate_id`, `tracking_link`

### Flow B: Trainer Accepts + Connects Social
1. Trainer taps Accept → Supabase update `status: 'accepted'`
2. App calls `POST /api/trainers/[id]/create-affiliate` → tracking link stored
3. App calls `POST /api/phyllo/sdk-token` → `phylloUserId` + `sdkToken`
4. Phyllo SDK opens → trainer connects Instagram/TikTok
5. `onAccountConnected` → Supabase update `phyllo_account_id`
6. Tracking link displayed in app

### Flow C: Admin Reviews Performance
1. Phyllo tab: `/api/phyllo/accounts` + `/api/phyllo/content` → post metrics
2. Trackdesk tab: `/api/trackdesk/conversions` → clicks + commission per trainer

---

## Row Level Security Summary

| Table | Trainer | Admin |
|---|---|---|
| `users` | Read/write own row | Read all |
| `campaigns` | Read only | Full access |
| `trainer_campaigns` | Read/update own rows | Full access |

Service role key (used in Next.js API routes) bypasses RLS entirely. Anon key (used in browser + app) is subject to RLS.

---

## Environment Setup

### Supabase
1. Create project at supabase.com
2. Run `001_initial_schema.sql` in the SQL editor
3. Go to Settings → API → copy URL, anon key, service role key
4. Enable Email Auth under Authentication → Providers
5. After registering your own account, go to Table Editor → users → set your `role` to `'admin'` manually

### Phyllo
1. Log into app.getphyllo.com → Settings → API Keys
2. Copy Client ID and Client Secret
3. Sandbox URL: `https://api.sandbox.getphyllo.com/v1`
4. Use Phyllo sandbox test creator accounts for development

### Trackdesk
1. Dashboard → Settings → API Access → generate Personal Access Token
2. Create an Offer in Trackdesk pointing to your Shopify store URL
3. Copy the Offer ID → `TRACKDESK_OFFER_ID`
4. Confirm base URL from developers.trackdesk.com

---

## Important Notes for Cursor

- **Trackdesk is always two calls.** `register-with-user` → `affiliateId`, then `tracking-links/v1/build` → `linkUrl`. Wrap both in try/catch. Only write to Supabase if both succeed.

- **Trackdesk base URL — confirm before building.** Confirmed endpoints: `POST /api/node/affiliates/v1/register-with-user` and `POST /api/node/tracking-links/v1/build`. Verify base URL from developers.trackdesk.com.

- **Trackdesk has no sandbox.** All calls are live. Use test email addresses during development.

- **Trackdesk conversions endpoint — confirm path.** The affiliate creation and link-building endpoints are confirmed. Verify the exact reporting/conversions path from developers.trackdesk.com.

- **Phyllo SDK is mobile-only.** Admin dashboard calls Phyllo server-side only. Never from the browser.

- **Phyllo requires Instagram Business/Creator accounts** linked to a Facebook Page. Show a clear warning in-app before Connect.

- **Phyllo SDK token is short-lived.** Never store it. `phyllo_user_id` and `phyllo_account_id` in Supabase are permanent.

- **All Trackdesk and Phyllo calls are server-side only.** Never call them from React Native or the browser directly — always via Next.js API routes.

- **Supabase Realtime** is available on trainer_campaigns — use it in the trainer app so invites appear instantly without polling.

- **Admin role is set manually for POC.** Register, then set `role = 'admin'` in the users table via Supabase Table Editor.

- **Use service role key only in Next.js API routes** (server-side). Never expose it to the browser or the Expo app.

---

## What Success Looks Like

1. Admin creates a campaign with a Trackdesk Offer ID, invites a trainer by email
2. "Generate Link" → Trackdesk creates affiliate + returns tracking link → stored in Supabase
3. Trainer opens app, sees invite (via Realtime), taps Accept → tracking link appears
4. Phyllo SDK launches → trainer connects Instagram → `phyllo_account_id` saved in Supabase
5. Admin → Phyllo tab → trainer's follower count and post metrics visible
6. Admin → Trackdesk tab → clicks and conversions from the tracking link visible
