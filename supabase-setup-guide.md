# Supabase Database Setup Guide

## Step-by-Step Instructions

### 1. Create Supabase Project

1. Go to https://supabase.com
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - **Name**: Mend (or your preferred name)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to you
5. Click "Create new project"
6. Wait 2-3 minutes for project to be created

### 2. Get Your API Keys

Once project is ready:

1. Go to **Settings** (gear icon) → **API**
2. You'll see:
   - **Project URL** - Copy this (publishable)
   - **Project API keys** section:
     - **anon public** key - Copy this (publishable, safe for client)
     - **service_role secret** key - Copy this (SECRET! server-side only)

3. Add to your `.env.local`:
   ```env
   # Publishable keys (safe for client-side)
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc... (anon public key)
   
   # Secret key (server-side only, never expose!)
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGc... (service_role secret key)
   ```

**Note**: 
- `anon public` = Publishable key (safe for browser)
- `service_role secret` = Secret key (keep private, server-side only)

### 3. Run Database Migrations

1. In Supabase Dashboard, click **SQL Editor** (left sidebar)

2. **First Migration** - Create tables:
   - Open `supabase/migrations/001_initial_schema.sql` in your editor
   - Copy ALL contents
   - Paste into Supabase SQL Editor
   - Click **Run** (or press Cmd+Enter)
   - Should see "Success. No rows returned"

3. **Second Migration** - Seed data:
   - Open `supabase/migrations/002_seed_content.sql` in your editor
   - Copy ALL contents
   - Paste into Supabase SQL Editor
   - Click **Run**
   - Should see "Success. No rows returned"

### 4. Verify Tables Created

1. In Supabase Dashboard, go to **Table Editor**
2. You should see these tables:
   - `users`
   - `reflections`
   - `mood_entries`
   - `content_library`
   - `emotion_matrix`

✅ Database is ready!

### Troubleshooting

**Migration fails?**
- Make sure you copied the ENTIRE file
- Check for syntax errors in SQL Editor
- Try running each statement separately

**Can't see tables?**
- Refresh the Table Editor
- Check SQL Editor for error messages

**Need help?**
- Supabase docs: https://supabase.com/docs
- Check migration files for comments

