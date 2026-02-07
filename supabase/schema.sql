-- Run this in Supabase SQL Editor to create tables and RLS.

-- Enquiries from the contact form
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now() not null,
  name text not null,
  email text not null,
  phone text,
  message text,
  service_type text,
  source_page text,
  ip inet,
  user_agent text
);

-- Analytics events (page_view, contact_click, form_submit, form_start)
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now() not null,
  event_type text not null,
  path text,
  referrer text,
  session_id text,
  payload jsonb default '{}'
);

-- Optional: index for admin dashboard queries
create index if not exists idx_analytics_events_created_at on public.analytics_events (created_at desc);
create index if not exists idx_analytics_events_event_type on public.analytics_events (event_type);
create index if not exists idx_enquiries_created_at on public.enquiries (created_at desc);

-- RLS: allow anonymous insert for enquiries and analytics (API uses service role or anon with insert policy)
alter table public.enquiries enable row level security;
alter table public.analytics_events enable row level security;

-- Allow inserts from anon (for API routes using anon key) or service role
create policy "Allow insert enquiries" on public.enquiries for insert with check (true);
create policy "Allow insert analytics" on public.analytics_events for insert with check (true);

-- Admin read: only authenticated users (you will add admin check via app or custom claim)
create policy "Allow read enquiries for authenticated" on public.enquiries for select using (auth.role() = 'authenticated');
create policy "Allow read analytics for authenticated" on public.analytics_events for select using (auth.role() = 'authenticated');

-- Note: Create an admin user in Supabase Auth (Dashboard > Authentication > Users > Add user).
-- Then use that email/password to log in at /admin/login.
