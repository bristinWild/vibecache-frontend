# VibeCache Marketplace

## Run locally

Start the VibeCache API on port 3000, then run the marketplace:

```bash
npm run dev
```

The site runs at `http://localhost:5173` and proxies `/v1` requests to the
local API.

## Use a deployed API

Copy `.env.example` to `.env.local` and set:

```bash
VITE_VIBECACHE_API_URL=https://your-vibecache-api.example.com
```

The same read-only catalog, Cliper inspection, planning, and execution routes
are then used against that API. If the API is unavailable, the marketplace
falls back to its bundled catalog data.

## Configure Supabase Auth

Create a Supabase project, enable Email auth, then add the project URL and
anon key to `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Read-only marketplace browsing works without authentication. Signed-in access
is required for capsule execution and capsule submissions. Never put a
Supabase service-role key in the frontend.

## Persist authenticated workspaces

Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor.
It creates per-user project and activity tables with Row Level Security. The
frontend keeps the bundled demo workspace for guests and loads/saves the
authenticated user's projects and activity after sign-in.
