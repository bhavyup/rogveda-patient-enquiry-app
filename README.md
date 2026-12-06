# ROG Health — Patient Enquiry Web App

Built for the Global Rogveda Health Solutions LLP **AI Builder (Tech / AI)**
48-hour Selection Challenge (applied 6 Dec 2026, Unstop #1845037).

## What it is

A working, mobile-first patient enquiry web app with two pages:

- **Patient page (`/`)** — a consultation booking form: full name, phone /
  WhatsApp number, symptoms or enquiry, preferred date and time slot.
  Validates every field, saves the enquiry, and shows a confirmation with a
  reference ID (ROG-1001, ROG-1002, …).
- **Admin page (`/admin`)** — a review list for the care team: total / new /
  contacted / resolved counts, live search (name, phone, symptoms, ID),
  status filters, and a per-enquiry status changer (New → Contacted →
  Resolved) with an expandable detail view.

## Stack

Next.js 16 (App Router, TypeScript) + Tailwind CSS 4. No backend: enquiries
are stored in the browser's localStorage, so the app runs as a static site
with zero configuration. Four realistic demo enquiries are seeded on first
load so the admin list is usable immediately.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The admin list is at `/admin`.

## Deploy it (live link for the submission)

1. Push this folder to a new GitHub repo.
2. On [vercel.com/new](https://vercel.com/new), import the repo. Framework
   preset: Next.js. No environment variables needed.
3. Deploy. Vercel gives you the live link.

## Submit

Send Rogveda the live link and the GitHub repo link, as the challenge asks.
The listing says to submit both links; there is no upload step.

## Honest notes

- **Persistence is localStorage.** An enquiry submitted in one browser shows
  up in the admin list in that same browser. That is enough for the challenge
  demo, but it is not a shared database. If you want enquiries visible across
  devices, swap `src/lib/store.ts` for Supabase (free tier) — the pages
  already go through `loadEnquiries` / `addEnquiry` / `setEnquiryStatus`, so
  only that one file changes.
- **The seed enquiries are demo data.** They show the admin list working.
  Clear them by clearing the site's localStorage, or leave them — they read
  as realistic sample data.
- Built with AI tools, as the challenge itself asks. Review the code before
  you submit it: it is yours to change.
