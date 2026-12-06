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

## Admin access

The admin list at `/admin` is behind a passcode: `rogveda-admin`. It stays
unlocked for the browser session once entered. This is a demo gate, not real
authentication: the passcode lives in the client code, and real auth needs a
backend with accounts. Share the passcode with the ROG Health team when you
submit the links.

## Data — Supabase

Enquiries live in Supabase, project `rogveda-patient-enquiry` (Mumbai,
free tier), table `public.enquiries`. Row level security is on, with public
policies for select, insert and update on the anon key, so any visitor can
book and the care team can update statuses. The app reads
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the
environment; both are set on the Vercel project for production, preview and
development. The anon key is a public client key by design; the service_role
key is never used by the app.

## Honest notes

- **No demo data.** The admin list starts empty and only shows enquiries
  actually submitted through the patient page. Nothing in it is pre-filled.
- **Shared storage, still a demo backend.** Every browser reads and writes
  the same Supabase table, so an enquiry booked on a phone shows up in
  admin on a laptop. There is no real authentication yet: the admin
  passcode is a client-side gate, and the anon key can read, insert and
  update rows by design. A production version would add Supabase Auth for
  the care team and tighten the policies to signed-in staff only.
- **Light theme, always.** The app is forced to a light theme
  (`color-scheme: light`, no dark-mode switch) and every form label and input
  carries an explicit dark text colour, so the form stays readable in any
  browser theme.
- Built with AI tools, as the challenge itself asks. Review the code before
  you submit it: it is yours to change.
