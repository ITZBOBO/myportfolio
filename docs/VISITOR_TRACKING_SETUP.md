# Visitor Tracking Setup Guide

Your portfolio now includes a built-in, displayable **Visitor Telemetry & Live Views** system (`src/lib/visitorTracker.ts` + `src/components/VisitorDashboardModal.tsx`).

## What Works Out of the Box (Zero Config)
- **Global Live View Counter:** Uses `api.counterapi.dev` to increment total views once per unique browser session and displays the live count in the Footer (`Views` pill) and inside the Interactive Terminal (`visitors` command).
- **Real-Time Telemetry Capture:** Detects visitor City/Country, Device/OS/Browser, Referrer (`linkedin.com`, `github.com`, `Direct`), and real in-session interactions (`Downloaded CV`, `Inspected Project: ...`, `Opened Contact Form`, `Sent Message`).
- **Displayable Analytics Dashboard:** Click the **`Views` pill** in the Footer, press `Ctrl + Shift + A`, visit `/?analytics=1`, or run `visitors` inside the Interactive Terminal.

## Optional: Enable Permanent Cross-Device Visitor History (Supabase)
To see visitors from *other* people's phones and laptops inside your Visitor Telemetry Dashboard:

1. Create the table in your Supabase SQL Editor:
```sql
create table if not exists portfolio_visits (
  id text primary key,
  timestamp timestamptz not null default now(),
  city text,
  country text,
  country_code text,
  isp text,
  device text,
  os text,
  browser text,
  referrer text,
  path text,
  actions jsonb default '[]'::jsonb
);

alter table portfolio_visits enable row level security;

create policy "Allow public insert visits"
  on portfolio_visits for insert with check (true);
create policy "Allow public update visits"
  on portfolio_visits for update using (true);
create policy "Allow public read visits"
  on portfolio_visits for select using (true);
```

2. Add these to `.env` (and your Vercel/Netlify dashboard):
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_CLARITY_ID=your-microsoft-clarity-project-id
```
