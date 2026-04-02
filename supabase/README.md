# Supabase Database Setup

## Migrations

### Option 1: Supabase CLI (recommended)

```bash
# Install Supabase CLI if not already installed
brew install supabase/tap/supabase

# From the repository root (creates config.toml if missing)
supabase init

# Link to your project (project ref is in the Supabase dashboard URL)
supabase link --project-ref <your-project-ref>

# Apply migrations
supabase db push
```

### Option 2: Supabase Dashboard SQL Editor

1. Open your Supabase project dashboard.
2. Go to **SQL Editor**.
3. Copy the contents of `migrations/001_initial_schema.sql`.
4. Paste and click **Run**.

### Option 3: psql direct connection

```bash
psql "postgresql://postgres:<password>@db.<project-ref>.supabase.co:5432/postgres" \
  -f migrations/001_initial_schema.sql
```

## Schema Overview

| Table | Description |
|-------|-------------|
| `public.habits` | User-defined habits with frequency, color, and icon settings |
| `public.habit_completions` | Per-day completion records linked to habits |

Streaks and estadísticas se calculan en el cliente a partir de `habit_completions`; no hay funciones RPC obligatorias en la base de datos.

## Security

Row Level Security (RLS) is enabled on both tables. All policies enforce `auth.uid() = user_id`, so users can only access their own data.
