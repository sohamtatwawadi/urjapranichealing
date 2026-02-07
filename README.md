# Urja Pranic Healing – Website

Next.js 14 site for [Urja Pranic Healing](https://www.urjapranichealing.in) with admin dashboard and analytics.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS (purple, calm theme)
- **Backend:** Supabase (Auth + Postgres for enquiries and analytics)
- **Hosting:** Vercel (recommended)

## Setup

1. **Clone and install**
   ```bash
   npm install
   ```

2. **Supabase**
   - Create a project at [supabase.com](https://supabase.com).
   - In SQL Editor, run the contents of `supabase/schema.sql`.
   - In Authentication > Users, add an admin user (email + password) for `/admin`.
   - In Project Settings > API, copy URL and anon key, and create a service role key.

3. **Environment**
   - Copy `.env.local.example` to `.env.local`.
   - Set:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
   - Optional: `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.urjapranichealing.in`) for sitemap/SEO.
   - Optional: `NEXT_PUBLIC_GA_MEASUREMENT_ID` for Google Analytics 4.

4. **Run**
   ```bash
   npm run dev
   ```
   - Site: [http://localhost:3000](http://localhost:3000)
   - Admin: [http://localhost:3000/admin](http://localhost:3000/admin) (log in with the Supabase user you created).

## Deploy (Vercel)

1. Push the repo to GitHub and import the project in Vercel.
2. Add the same env vars in Vercel (Project > Settings > Environment Variables).
3. Add your domain (e.g. `urjapranichealing.in` and `www.urjapranichealing.in`) in Vercel and point DNS as instructed.
4. After go-live, add the site in [Google Search Console](https://search.google.com/search-console) and submit the sitemap: `https://www.urjapranichealing.in/sitemap.xml`.

## Features

- **Public site:** Home, About, Services, Training, Gallery, Testimonials, Contact (theme matches urjapranichealing.in, purple and calm).
- **Enquiry form:** Saves to Supabase and visible in admin.
- **Analytics:** Page views (throttled), contact clicks, form submits stored in Supabase and shown in admin.
- **Admin:** `/admin` – dashboard with enquiry list and analytics; `/admin/login` – sign in with Supabase Auth.

## Theme

The UI uses a purple, mindfulness-inspired palette (Tailwind `urja-*` and `calm-*`) and Nunito font for a calm, peaceful feel aligned with the original site.
