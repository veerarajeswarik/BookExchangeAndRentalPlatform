# BookLoop — Book Exchange & Rental Platform

React + Vite application with Supabase Auth/PostgreSQL and Vercel deployment.

## Included
- Sign up / sign in
- Browse and search available books
- Category filtering
- Create, edit and delete personal book listings
- Exchange and rental request workflows
- Owner accept / reject controls
- Profile and request views
- PostgreSQL Row Level Security policies

## Setup
1. Create a project at https://supabase.com.
2. Open Supabase SQL Editor and run all of `supabase/schema.sql`.
3. Copy Project URL and anon/public key from Project Settings → API.
4. Create a local `.env` with:
   `VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co`
   `VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY`
5. Run `npm install` then `npm run dev`.

## Deploy to Vercel
Import the GitHub repository as a Vite project. Build command: `npm run build`; output directory: `dist`. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as Environment Variables and deploy. `vercel.json` supports SPA routes.

Never use the Supabase service-role key in browser code. This is an MVP; it does not include payment processing, delivery tracking, rental due-date enforcement, or admin moderation.
