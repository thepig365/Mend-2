# Next Steps - Mend Platform Setup

## ✅ Completed
- Node.js installed
- Dependencies installed

## Step 1: Create Environment Variables File

Run this command:
```bash
cd /Users/leonzhmac/Mend
cp .env.local.example .env.local
```

Then edit `.env.local` and add your API keys:
- **Supabase URL & Keys**: Get from https://supabase.com
- **Anthropic API Key**: Get from https://console.anthropic.com

## Step 2: Set Up Supabase Database

1. **Create Supabase Project:**
   - Go to https://supabase.com
   - Sign up/Login
   - Click "New Project"
   - Fill in project details
   - Wait for project to be created

2. **Get Your Keys:**
   - Go to Project Settings > API
   - Copy:
     - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
     - anon/public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - service_role key → `SUPABASE_SERVICE_ROLE_KEY`

3. **Run Database Migrations:**
   - In Supabase Dashboard, go to SQL Editor
   - Copy contents of `supabase/migrations/001_initial_schema.sql`
   - Paste and click "Run"
   - Repeat for `002_seed_content.sql`

## Step 3: Get Anthropic API Key

1. Go to https://console.anthropic.com
2. Sign up/Login
3. Create an API key
4. Copy the key to `.env.local` as `ANTHROPIC_API_KEY`

## Step 4: Start the Development Server

```bash
cd /Users/leonzhmac/Mend
npm run dev
```

Then open http://localhost:3000 in your browser!

## Quick Commands Reference

```bash
# Create env file
cp .env.local.example .env.local

# Edit env file (use your preferred editor)
nano .env.local
# or
open -a TextEdit .env.local

# Start dev server
npm run dev
```

