# Lean In Jobs

A curated job board for the Lean In Connect community — roles at companies genuinely investing in women's leadership, with the details that matter (pay range, level, remote/hybrid, and a women‑in‑leadership signal per company) surfaced up front.

**Live demo:** _add your Vercel URL here after deploying_
**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Prisma 7 · PostgreSQL · Framer Motion · deployed on Vercel + Neon

---

## Why this experience

Lean In exists to help women advance — and the single most concrete lever in a career is _the next role_. The brief's own numbers say it: only 93 women are promoted to manager for every 100 men. A job board is where "advancement" stops being abstract and becomes a button you can press.

So I built the thing a community member would actually use to take a step forward: **find a role, see whether the company walks the walk, save it, and apply — all in a few minutes.** Every company card leads with a women‑in‑leadership figure, because that's the signal this audience is uniquely positioned to care about and that most job boards bury.

## The three screens

1. **Browse** (`/`) — a hero framing the mission, then live search + faceted filters (function, level, workplace, minimum salary) over a two‑column card grid. Filtering hits a real API and re‑queries the database.
2. **Role detail** (`/jobs/[slug]`) — full description, responsibilities, qualifications, benefits, a company profile, and a sticky **Apply / Save** panel. Applying opens a validated form.
3. **Your job search** (`/saved`) — tabs for **Saved** roles and submitted **Applications**, both persisted per visitor.

## What's real vs. mocked

I wired the product's spine end‑to‑end and was deliberate about where I stopped.

| Genuinely real | Seeded / simplified |
| --- | --- |
| PostgreSQL database (Prisma schema + migration) | The job **catalog** is curated sample data (12 fictional companies, 24 roles) |
| REST API: `GET /api/jobs` with server‑side search + filtering, `POST`/`DELETE /api/saved`, `GET`/`POST /api/applications` | Companies are fictional — I avoided inventing statistics about real organizations |
| Persistence: saved jobs and applications survive refresh and are tied to _you_ | Identity is a lightweight cookie session, **not** full auth |
| Input validation (zod) with field‑level error responses | Applications are stored to demonstrate the flow, not sent to employers |
| Optimistic UI that reverts on failure | No email, file uploads, or admin side |

**Why curated data, not a live jobs API or scraping:** third‑party APIs mean keys, rate limits, and terms that make a _live demo link_ fragile; scraping is a ToS/legal minefield. Every marketplace seeds its catalog before it has real supply — this is the honest version of that.

## Architecture

```
Browser ──▶ Next.js App Router (Vercel)
              ├─ Server Components ──▶ lib/jobs.ts ──▶ Prisma 7 ──▶ Postgres (Neon)
              ├─ Route Handlers (/api/*) ─────────────▶  (adapter: @prisma/adapter-pg)
              └─ proxy.ts  → issues a session cookie so state belongs to a visitor
```

- **One source of truth for queries.** [`src/lib/jobs.ts`](src/lib/jobs.ts) builds the Prisma `where`/`orderBy` and serializes rows to DTOs. Both the Browse page (initial SSR render) and `GET /api/jobs` (client‑side filtering) call it, so filtering logic never drifts between server and API.
- **DTO boundary.** Server code returns plain, serializable [`JobDTO`](src/lib/types.ts) shapes (dates as ISO strings) so client components render one consistent type whether data arrived via SSR or fetch.
- **Sessions without auth.** [`src/proxy.ts`](src/proxy.ts) (Next 16's renamed middleware) mints an `httpOnly` session id on first visit. Saves and applications hang off that id — real per‑visitor persistence, none of the weight of an auth provider. Swapping in real auth later means replacing one `getSessionId()` call.
- **Prisma 7 is engine‑less:** the query runs through a driver adapter (`@prisma/adapter-pg`) rather than a Rust binary. The same [`src/lib/prisma.ts`](src/lib/prisma.ts) singleton points at Docker Postgres locally and Neon in production — only the connection string changes.

### Data model

`Company (1) ──▶ (∞) Job`, and per‑visitor `SavedJob` and `Application` rows keyed by `sessionId`. Taxonomy (function, level, workplace, application status) is modeled as **Postgres enums** so the same vocabulary is enforced in the database, the API filters, and the UI. See [`prisma/schema.prisma`](prisma/schema.prisma).

## Design decisions

- **A fresh, editorial visual language.** The brief invited a new palette, so I moved away from Lean In's red to a warm, confident system — deep **plum + berry** with coral/amber accents on **cream** — paired with **Fraunces** (a high‑contrast display serif) over **Inter**. The goal: feel human and aspirational, not like a corporate ATS.
- **Motion with restraint.** Framer Motion powers the filter‑pill indicator, tab transitions, the save "pop," and the apply modal spring — small moments that make it feel alive. Crucially, **initial content is visible without JS**; only _filtered_ results animate in, and everything respects `prefers-reduced-motion`.
- **Progressive disclosure.** Cards lead with the decision‑making facts (title, level, remote, pay, women‑in‑leadership); depth lives on the detail page.
- **Accessible by construction:** stretched‑link cards (no nested interactive elements), visible focus rings, `aria-pressed` toggles, labeled controls.

## Running locally

**Prerequisites:** Node 20.9+ and Docker.

```bash
# 1. Start a local Postgres
docker run --name leanin-pg -e POSTGRES_PASSWORD=leanin -e POSTGRES_USER=leanin \
  -e POSTGRES_DB=leanin -p 5432:5432 -d postgres:16

# 2. Configure env
cp .env.example .env        # DATABASE_URL already points at the container above

# 3. Install, migrate, seed
npm install
npx prisma migrate dev
npm run db:seed

# 4. Run
npm run dev                 # http://localhost:3000
```

## Deploying (free)

1. Push this repo to GitHub.
2. Create a free **Neon** Postgres project → copy its connection string.
3. Import the repo into **Vercel**; set `DATABASE_URL` to the Neon string.
4. Point `DATABASE_URL` at Neon locally and run `npx prisma migrate deploy` then `npm run db:seed` to create and populate the tables.
5. Deploy. `postinstall` runs `prisma generate` automatically.

## What I'd build next

- **Real auth** (email magic link) so a profile follows you across devices — the session model is designed to make this a swap, not a rewrite.
- **Reusable application profile** (résumé + answers) so applying is one tap after the first time.
- **Employer side:** post a role, view applicants, move them through stages (the `ApplicationStatus` enum already anticipates this).
- **Smarter matching & alerts:** "roles like this," saved searches, and a weekly digest.
- **Server‑driven pagination + URL‑synced filters** for shareable searches and larger catalogs.
- **Tests:** unit tests around `buildJobWhere`/`parseJobFilters` and a Playwright pass over the apply flow.

## Where I focused & why

The role is full‑stack, so I aimed for a **balanced** build: a UI with real craft _and_ a backend slice that genuinely works — database, migration, typed API, validation, and persistence you can feel. I invested the most in the pieces that reveal how someone thinks: the **query/DTO boundary**, the **session‑based persistence**, and the **filter → API → DB** loop, plus enough front‑end polish that it feels like a product, not a demo.

_Built as a first‑round assignment for Lean In. Companies and roles are fictional sample data._
