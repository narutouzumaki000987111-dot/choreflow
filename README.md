# ChoreFlow

A calm, fair way for roommates, families, and shared houses to split chores. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and Recharts.

## What's included

- **Landing page** — hero, features, how-it-works, testimonials, pricing, FAQ, CTA
- **Auth** — email/password sign up and log in (NextAuth v5)
- **Houses** — create a house, invite others with a 6-character code
- **Chores** — create, assign, complete, delete; category, priority, repeat, room, colour label, notes, estimated time
- **Fair rotation engine** — auto-assigns recurring chores to whoever has the lightest recent load, never the same person twice in a row when others are available
- **Calendar** — month view of every chore, colour-coded
- **Members** — roster with points, streaks, and completion rate (leaderboard-style)
- **Shopping list** — shared, with buyer assignment and purchased state
- **Bill tracker** — equal-split bills with a "mark as paid" per member
- **Statistics** — member performance and category-distribution charts
- **Settings** — profile, dark mode, rotation rule
- **Dark mode**, responsive layout, mobile bottom nav

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Create an account, then create or join a house.

### About the database

This project ships with a **lightweight JSON-file data store** (`lib/store.ts`, backed by `data/db.json`) instead of a live database. That was a deliberate choice to make the app runnable instantly with zero setup and no external accounts — every server action and page reads and writes through that one file, so it's a genuine, working full-stack app out of the box.

It is **not** what you should run in production (a serverless platform like Vercel doesn't have a persistent local filesystem). For production, switch to Postgres via Prisma — the schema is ready to go:

```bash
npm install prisma @prisma/client
# put your Postgres connection string in .env as DATABASE_URL
npx prisma migrate dev --name init
```

Then re-implement the functions in `lib/store.ts` (`getDB`, `saveDB`, and the small query helpers in `lib/context.ts`/`lib/actions.ts`) as real `prisma.*` queries. Because every part of the app imports from `lib/store.ts` rather than touching a file directly, this is a contained, one-file swap — the schema in `prisma/schema.prisma` already matches the shapes used everywhere else in the code.

## Deploying to production

### 1. Set up Supabase (Postgres + optional file storage)

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **Project Settings → Database** and copy the connection string (use the "Transaction" pooler URL for serverless)
3. Add it to your `.env` as `DATABASE_URL`
4. Run `npx prisma migrate dev` locally once to create the tables, then commit the migration

### 2. Configure auth

In `.env` (and in Vercel's Environment Variables):

```
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="generate one with: openssl rand -base64 32"
NEXTAUTH_URL="https://your-domain.vercel.app"
```

To add **Google login** (scaffolding for it is straightforward to add to `lib/auth.ts` with `next-auth/providers/google`):

1. Create OAuth credentials at [console.cloud.google.com](https://console.cloud.google.com/apis/credentials)
2. Authorized redirect URI: `https://your-domain.vercel.app/api/auth/callback/google`
3. Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` to your env vars
4. Add the provider to the `providers` array in `lib/auth.ts`

### 3. Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repo directly in the Vercel dashboard. Set the environment variables above in **Project Settings → Environment Variables** before the first deploy.

### 4. Post-deploy checklist

- [ ] Confirm `DATABASE_URL` points at Supabase, not `file:./dev.db`
- [ ] Confirm `NEXTAUTH_URL` matches your real domain
- [ ] Run `npx prisma migrate deploy` against the production database
- [ ] Re-enable `next/font/google` for the Inter font in `app/layout.tsx` if you'd like real Google Fonts (this sandbox couldn't reach `fonts.googleapis.com`, so it currently falls back to the system font stack — this works fine on Vercel with normal internet access)

## What's stubbed vs. fully built

To be upfront about scope — this is a genuinely working app, but a few items from a "build absolutely everything" spec are intentionally left as clear extension points rather than fully wired:

| Feature | Status |
|---|---|
| Core CRUD, rotation engine, auth, calendar, stats, shopping, bills | Fully working |
| Dark mode, responsive/mobile nav | Fully working |
| Email notifications / push notifications | Stub — in-app notification list only |
| Drag-and-drop calendar resize | Not implemented — calendar is read/click, not drag |
| Google login | Scaffolding documented above, needs your OAuth credentials |
| Gamification badges/achievements | Points + streak + leaderboard implemented; badge icons not designed |
| Automated tests | Not included — see "Testing" below for a recommended starting point |

## Testing

No test suite is included yet. A reasonable starting point for a project this shape:

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

Focus first on `lib/rotation.ts` (pure functions, easy to unit test) and the server actions in `lib/actions.ts`.

## Project structure

```
app/
  page.tsx              # landing page
  login/, register/     # auth pages
  onboarding/            # create/join house
  (app)/                 # protected app shell (sidebar + topbar)
    dashboard/
    chores/
    calendar/
    members/
    shopping/
    bills/
    stats/
    settings/
  api/auth/[...nextauth]/
components/
  ui/                    # design-system primitives
  marketing/             # landing page sections
  app-shell/             # sidebar, topbar, mobile nav
  features/              # feature-specific interactive bits
lib/
  store.ts               # data layer (swap for Prisma in production)
  actions.ts              # all server actions (mutations)
  auth.ts                 # NextAuth config
  rotation.ts              # fair-rotation engine
  types.ts                 # shared TypeScript types
  context.ts               # loads the current user's house context
prisma/
  schema.prisma           # production Postgres schema (Supabase-ready)
```
