# Quick Setup Guide - Mend Platform

## ✅ You've Completed:
- ✅ Node.js installed
- ✅ Dependencies installed

## 🚀 Next Steps:

### Step 1: Set Up Environment Variables

Run this command:
```bash
cd /Users/leonzhmac/Mend
./setup-env.sh
```

Or manually create `.env.local` and add:
```env
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
SUPABASE_SERVICE_ROLE_KEY=your_key_here
ANTHROPIC_API_KEY=your_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 2: Get Your API Keys

#### Supabase Setup:
1. Go to https://supabase.com and create account/project
2. In Dashboard → Settings → API, copy:
   - Project URL
   - anon/public key
   - service_role key
3. Paste into `.env.local`

#### Anthropic API Key:
1. Go to https://console.anthropic.com
2. Sign up/Login
3. Create API key
4. Copy to `.env.local`

### Step 3: Set Up Database

1. In Supabase Dashboard → SQL Editor
2. Open `supabase/migrations/001_initial_schema.sql`
3. Copy all contents and paste into SQL Editor
4. Click "Run"
5. Repeat for `002_seed_content.sql`

### Step 4: Start the App!

```bash
cd /Users/leonzhmac/Mend
npm run dev
```

Open http://localhost:3000 🎉

## 📋 Quick Commands

```bash
# Create env file
./setup-env.sh

# Edit env file
nano .env.local
# or
open -a TextEdit .env.local

# Start dev server
npm run dev
```

## 🆘 Need Help?

- See `NEXT_STEPS.md` for detailed instructions
- See `SETUP.md` for full setup guide

