# How to Find Your Supabase Keys - Step by Step

## Step 1: Log into Supabase

1. Go to https://supabase.com
2. Log in to your account
3. You should see your project(s) listed

## Step 2: Open Your Project

1. Click on your project name (or create a new one if you don't have one)
2. Wait for the dashboard to load

## Step 3: Find Settings

1. Look at the **left sidebar**
2. Click on the **gear icon** (⚙️) at the bottom
3. This opens **Settings**

## Step 4: Go to API Section

1. In the Settings menu, click **"API"**
2. You'll see a page with your API keys

## Step 5: Copy Your Keys

On the API page, you'll see:

### A. Project URL (at the top)
- Look for **"Project URL"** or **"Reference ID"**
- It looks like: `https://xxxxxxxxxxxxx.supabase.co`
- **Copy this entire URL**

### B. Project API keys (scroll down)
You'll see a section called **"Project API keys"** with two keys:

1. **anon public** key
   - Label: `anon` `public`
   - This is a LONG token starting with `eyJ...`
   - Usually 200+ characters
   - **Copy this entire token**

2. **service_role secret** key
   - Label: `service_role` `secret`
   - This is also a LONG token starting with `eyJ...`
   - Usually 200+ characters
   - **Copy this entire token**
   - ⚠️ Keep this secret!

## What the Keys Look Like

Supabase keys are JWT tokens that look like this:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0
```

They are:
- Very long (200+ characters)
- Start with `eyJ`
- Have multiple parts separated by dots (`.`)

## Quick Checklist

When you're on the API page, you should see:
- [ ] Project URL (e.g., `https://xxxxx.supabase.co`)
- [ ] anon public key (long token starting with `eyJ`)
- [ ] service_role secret key (long token starting with `eyJ`)

## If You Don't See These Keys

1. Make sure you're in the **Settings → API** section
2. Scroll down to see all keys
3. If you only see short keys, you might be in the wrong section
4. The keys should be in a section labeled **"Project API keys"**

## Next Steps

Once you have:
1. Project URL
2. anon public key (the long JWT token)
3. service_role secret key (the long JWT token)

Send them to me and I'll update your `.env.local` file!

