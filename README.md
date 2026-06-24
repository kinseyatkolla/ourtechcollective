# Our Tech Collective

A Vue.js website for Our Tech Collective.

## Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Supabase poll setup

The Projects page poll uses Supabase to store votes and show live results.

### 1. Create or open a Supabase project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Open an existing project or click **New project**
3. Wait for the project to finish provisioning

### 2. Run the poll SQL

1. In Supabase, open **SQL Editor**
2. Click **New query**
3. Paste the contents of [`supabase/poll.sql`](supabase/poll.sql)
4. Click **Run**

This creates:

- `poll_votes` table (one vote per browser, updatable)
- Row Level Security policies for anonymous voting
- `get_poll_results()` function for vote counts

If the table already exists, also run [`supabase/poll-other-option.sql`](supabase/poll-other-option.sql) to add the **Something else** option and custom text field.

### 3. Copy your API keys

1. In Supabase, open **Project Settings → API**
2. Copy **Project URL**
3. Copy **anon public** key (not the service role key)

### 4. Add local environment variables

Create a `.env` file in the project root:

```bash
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Restart `npm run dev` after changing `.env`.

### 5. Production deployment

Add the same two environment variables to your hosting provider before building/deploying.

For Vite, both values must start with `VITE_` to be available in the frontend.

### How voting works

- Each browser gets a random `voter_key` in `localStorage`
- Selecting a preset option immediately saves or updates that voter's row
- **Something else** shows a text box; the vote saves when you click **Submit idea**
- Custom ideas are stored in the `custom_text` column
- Results reload after each vote
- The leading option is shown above the list
- Voters can change their selection anytime

## Build

```bash
npm run build
npm run preview
```
