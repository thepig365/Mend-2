# Quick Start Guide - Mend Platform

## Step 1: Install Node.js

You need Node.js to run the Mend platform. Choose one of these methods:

### Method A: Install nvm (Node Version Manager) - Recommended

Run this command in your terminal:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

Then restart your terminal or run:
```bash
source ~/.zshrc
```

Install Node.js:
```bash
nvm install --lts
nvm use --lts
```

### Method B: Download from nodejs.org

1. Go to: https://nodejs.org/
2. Click "Download Node.js (LTS)"
3. Run the installer
4. Restart your terminal

### Verify Installation

After installing, verify it works:
```bash
node --version
npm --version
```

You should see version numbers (e.g., v20.x.x and 10.x.x)

## Step 2: Install Dependencies

Once Node.js is installed:

```bash
cd /Users/leonzhmac/Mend
npm install
```

This will install all required packages.

## Step 3: Set Up Environment Variables

1. Copy the example file:
```bash
cp .env.local.example .env.local
```

2. Edit `.env.local` and add your keys:
   - **Supabase URL & Keys**: Get from https://supabase.com (create a project)
   - **Anthropic API Key**: Get from https://console.anthropic.com

## Step 4: Set Up Database

1. Create a Supabase project at https://supabase.com
2. Go to SQL Editor in Supabase dashboard
3. Run the migrations:
   - Copy contents of `supabase/migrations/001_initial_schema.sql`
   - Paste and run in SQL Editor
   - Repeat for `002_seed_content.sql`

## Step 5: Run the Application

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Need Help?

- See `INSTALL_NODE.md` for detailed Node.js installation options
- See `SETUP.md` for detailed setup instructions
- See `README.md` for project overview

