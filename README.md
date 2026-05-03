# AI Roadmap Tracker

A private, six-month roadmap tracker for the Frontend → AI Engineer pivot.

**Two storage modes:**
- **Local-only** (default): Saves to browser `localStorage`. Single device.
- **Cloud-synced** (with Supabase): Syncs across all your devices. Free tier is more than enough.

The app starts in local-only mode. When you add Supabase credentials, it auto-upgrades to cloud sync — no code changes needed.

---

## Quick start (local-only)

You need Node.js 20+ installed.

```bash
npm install
npm run dev
```

The app is live at `http://localhost:5173`. Footer shows "Local only".

That's it. You can stop here if you only use one device.

---

## Adding Supabase sync (recommended)

Supabase is a free hosted Postgres database. Setup takes about 5 minutes.

### Step 1 — Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and sign up (use GitHub for fastest setup).
2. Click **New Project**.
3. Pick a project name (e.g., `roadmap-tracker`), set a database password (save it somewhere — you won't need it for the app, but you'll want it for emergencies), pick a region close to you (Mumbai or Singapore for India).
4. Wait ~2 minutes for the project to provision.

### Step 2 — Create the table

1. In the Supabase dashboard, click **SQL Editor** in the left sidebar.
2. Click **New Query**.
3. Open `supabase-setup.sql` from this repo, copy its contents, paste into the editor.
4. Click **Run** (or press Cmd/Ctrl + Enter).

You should see "Success. No rows returned." That's correct — you just created the table and security policy.

### Step 3 — Get your API keys

1. In Supabase dashboard, click the **gear icon** (Settings) at the bottom of the left sidebar.
2. Click **API** in the settings menu.
3. You'll see two values you need:
   - **Project URL** (under "Project URL")
   - **anon public key** (under "Project API keys" — the one labeled `anon` `public`, not `service_role`)

### Step 4 — Add credentials to your local app

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Open `.env.local` in your editor and fill in:
   ```
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...your-long-key...
   VITE_USER_ID=your-name-roadmap-2026
   ```

   `VITE_USER_ID` can be any string you choose. It identifies your row in the database. Pick something stable and use the same value on every device.

3. Restart the dev server (`Ctrl+C` then `npm run dev` — Vite needs to reload env vars).

The footer should now show "Synced" with a cloud icon. Your progress is being mirrored to Supabase.

### Step 5 — Use the same credentials on every device

To sync across devices, you need the **same three env vars** on each:

- For Vercel deployment: in your Vercel project → Settings → Environment Variables, paste the three values. Redeploy. Your live URL now syncs to the same database.
- For another local machine: copy `.env.local` over (or recreate it with the same values).

Same `VITE_USER_ID` = same row = same data.

---

## Deploy to Vercel

1. Push this folder to a new GitHub repo. (`.env.local` is gitignored — your keys are safe.)
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. **Before deploying:** click "Environment Variables" and add the three `VITE_*` values from your `.env.local`.
4. Click **Deploy**.

You'll get a URL like `your-roadmap.vercel.app`. Bookmark it. Pin the tab. Open it on every device.

---

## How sync works (the design notes)

I built this with a local-first architecture:

1. **localStorage is the source of truth for the UI.** Every checkbox toggle saves to localStorage instantly. The UI never waits for the network.
2. **Supabase is the canonical store.** Saves are mirrored to the cloud asynchronously (fire-and-forget).
3. **On app load**, localStorage renders immediately. In the background, the app pings Supabase. If cloud has newer data (later `updated_at`), it adopts the cloud state and updates the UI.
4. **Conflict resolution: last write wins**, based on `updated_at` timestamps. Edge case: if you toggle a task on two devices while both are offline, the one synced second wins. Acceptable tradeoff for a personal tracker.
5. **If Supabase is unreachable**, the app continues working from localStorage. You're never blocked by network issues.

This pattern — local-first with cloud sync — is how Linear, Notion, and many modern apps work. Worth understanding for interviews. Look up "local-first software" by Ink & Switch for the deeper background.

---

## Important notes on data

- Your data is stored in your Supabase project (and a copy in each browser's localStorage).
- The `anon` Supabase key is safe to expose in frontend code (that's its purpose), but the SQL policy allows any client with the key to read/write the `roadmap_state` table. For a personal app this is fine. Don't reuse this same key/setup for anything sensitive.
- To wipe everything: clear browser storage AND go to Supabase → Table Editor → `roadmap_state` and delete your row.
- Free Supabase tier: 500 MB database, plenty for a tracker like this for years. Projects pause after 1 week of inactivity but resume on next request.

---

## Customizing the roadmap

All tasks live in the `ROADMAP` constant near the top of `src/App.jsx`.
Edit the text, add tasks, remove tasks — the UI adapts automatically.

If you change task IDs after starting, you'll lose check states for the affected tasks. Add new tasks with new IDs to be safe.

---

## Project structure

```
.
├── package.json
├── vite.config.js
├── index.html
├── .env.example          # template — copy to .env.local
├── supabase-setup.sql    # one-time DB setup script
├── README.md
└── src/
    ├── main.jsx          # entry point
    ├── App.jsx           # main component + roadmap data
    ├── storage.js        # localStorage + Supabase abstraction
    └── index.css         # Tailwind import + base
```

---

## Stack

- **Vite 6** — build tool
- **React 19** — UI
- **Tailwind v4** — styling
- **lucide-react** — icons
- **@supabase/supabase-js** — cloud sync (optional)
- **localStorage** — local persistence
- Google Fonts (Fraunces, Manrope, JetBrains Mono) — runtime-loaded

---

## License

Yours. Use it, fork it, ship it.
