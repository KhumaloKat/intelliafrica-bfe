# Intelliafrica Cloud & AI

Professional cloud and AI training. This is a Next.js site with a public catalogue, student LMS, and admin CMS.

## Features

- Public marketing site: home, about, courses, learning paths, platforms, contact
- Course catalogue with enrolment requests
- Student accounts: email OTP, password reset, dashboard, lesson progress
- Admin CMS: courses, modules, lessons, students, enrolments, contact messages
- PostgreSQL via Prisma (Auth.js JWT sessions, no adapter tables)

## Stack

- Next.js 16 (App Router) and React 19
- Prisma 6 and PostgreSQL
- Auth.js v5 (credentials + OTP)
- Resend for contact mail, training-request alerts, verification and reset codes, and quotes
- Vercel-ready production build (`prisma generate` and `prisma migrate deploy` run before `next build`)

## Local setup

### 1. Install

```bash
npm install
```

### 2. Environment

Copy `.env.example` to `.env` and set at least:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection (local default uses port `54329`) |
| `AUTH_SECRET` | Long random string for sessions and OTP hashing |
| `AUTH_URL` | `http://localhost:3000` locally |
| `AUTH_TRUST_HOST` | `true` |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Optional; creates an admin user on seed |
| `RESEND_API_KEY` | Sends every site email |
| `RESEND_FROM` | `IntelliAfrica Academy <noreply@intelli-africa.com>` (verified root domain; do not use a subdomain in From) |
| `CONTACT_TO_EMAIL` | Inbox for contact forms and training-request alerts |

Generate `AUTH_SECRET` (PowerShell):

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

### 3. Database

Start the embedded Postgres used for local development (leave this terminal open):

```bash
npm run db:start
```

In another terminal, apply migrations and seed courses (and the admin user if those env vars are set):

```bash
npx prisma generate
npx prisma migrate deploy
npm run db:seed
```

### 4. Dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- Public site: `/`, `/courses`, `/about`, `/contact`
- Student: `/login`, `/register`, `/student/dashboard`
- Admin: `/admin` (use the seeded admin account)

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Next.js development server |
| `npm run build` | Generate Prisma client, migrate when `DATABASE_URL` is set, production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run db:start` | Embedded PostgreSQL on port `54329` |
| `npm run db:generate` | `prisma generate` |
| `npm run db:migrate` | `prisma migrate dev` |
| `npm run db:seed` | Seed catalogue and optional admin |
| `npm run db:setup` | `migrate deploy` then seed |

## Production (Vercel)

1. Import the GitHub repo into [Vercel](https://vercel.com).
2. Set environment variables for **Production** (and Preview if needed):
   - `DATABASE_URL` — Prisma Postgres (or other hosted Postgres) with `sslmode=require`
   - `AUTH_SECRET` — required; without it login returns a JSON configuration error
   - `AUTH_TRUST_HOST=true`
   - `AUTH_URL` — `https://bfe.intelli-africa.com` (the subdomain you open in the browser, not the apex domain)
   - `RESEND_API_KEY`, `RESEND_FROM`, and `CONTACT_TO_EMAIL`
3. Deploy. The build generates the Prisma client, runs migrations when `DATABASE_URL` is set, then builds Next.js. An empty `DATABASE_URL` still compiles, but the live site cannot reach Postgres until that variable has the hosted connection string.
4. Seed production **once** from your machine (do not seed on every deploy):

```bash
$env:DATABASE_URL="your-production-url"
$env:ADMIN_EMAIL="you@example.com"
$env:ADMIN_PASSWORD="a-strong-password"
npx prisma db seed
```

Keep local `.env` pointed at embedded Postgres for day-to-day work. Do not commit `.env`.

## Project layout

```
prisma/          Schema, migrations, seed
public/          Logo, course images, videos, theme CSS
scripts/         Local embedded Postgres
src/app/         Routes (public, student, admin, auth)
src/components/  UI for site, LMS, and CMS
src/lib/         Prisma, auth, email, course data
```

## Licence

Private — IntelliAfrica.
