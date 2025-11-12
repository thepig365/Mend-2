# API Keys Required - Explained

## Supabase Keys (3 keys needed)

### 1. Project URL (Publishable)
- **Location**: Settings → API → Project URL
- **Name in .env**: `NEXT_PUBLIC_SUPABASE_URL`
- **Example**: `https://xxxxx.supabase.co`
- **Type**: Publishable (safe for client-side)
- **Usage**: Used in browser and server

### 2. Anon/Public Key (Publishable)
- **Location**: Settings → API → Project API keys → `anon` `public`
- **Name in .env**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Example**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
- **Type**: Publishable (safe for client-side)
- **Usage**: Used in browser for authenticated requests
- **Security**: Protected by Row Level Security (RLS) policies

### 3. Service Role Key (SECRET - Keep Private!)
- **Location**: Settings → API → Project API keys → `service_role` `secret`
- **Name in .env**: `SUPABASE_SERVICE_ROLE_KEY`
- **Example**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
- **Type**: SECRET (server-side only, never expose!)
- **Usage**: Used only in server-side API routes
- **Security**: Bypasses RLS - keep this private!

## Anthropic API Key (1 key needed)

### API Key (SECRET - Keep Private!)
- **Location**: https://console.anthropic.com → API Keys
- **Name in .env**: `ANTHROPIC_API_KEY`
- **Example**: `sk-ant-xxxxx...`
- **Type**: SECRET (server-side only)
- **Usage**: Used in server-side API routes for AI generation

## Summary

### Publishable Keys (Safe for Client-Side):
- ✅ `NEXT_PUBLIC_SUPABASE_URL`
- ✅ `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Secret Keys (Server-Side Only):
- 🔒 `SUPABASE_SERVICE_ROLE_KEY` - Never expose!
- 🔒 `ANTHROPIC_API_KEY` - Never expose!

## How to Find Them in Supabase

1. Go to your Supabase project dashboard
2. Click **Settings** (gear icon) → **API**
3. You'll see:
   - **Project URL** → Copy this
   - **Project API keys** section:
     - `anon` `public` → Copy this (publishable)
     - `service_role` `secret` → Copy this (SECRET!)

## Your .env.local Should Look Like:

```env
# Publishable (safe for client)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc... (anon public key)

# Secret (server-side only)
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc... (service_role secret key)
ANTHROPIC_API_KEY=sk-ant-xxxxx...

# App config
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Important Security Notes

1. **Never commit `.env.local` to git** (already in .gitignore)
2. **Never share secret keys** publicly
3. **Publishable keys** (with `NEXT_PUBLIC_` prefix) are safe for client-side
4. **Secret keys** should only be used in server-side code (API routes)

