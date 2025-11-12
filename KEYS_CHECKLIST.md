# API Keys Checklist

## What You Need

### ✅ Supabase (3 items)
- [ ] **Project URL** - `https://xxxxx.supabase.co`
- [ ] **anon public key** - Long JWT token (starts with `eyJ`, 200+ chars)
- [ ] **service_role secret key** - Long JWT token (starts with `eyJ`, 200+ chars)

### ✅ Anthropic (1 item)
- [ ] **API Key** - Starts with `sk-ant-`

## Where to Find Them

### Supabase Keys:
1. Go to https://supabase.com
2. Open your project
3. Settings (⚙️) → API
4. See `FIND_SUPABASE_KEYS.md` for detailed steps

### Anthropic Key:
1. Go to https://console.anthropic.com
2. API Keys section
3. Create new key
4. See `get-anthropic-key.md` for detailed steps

## Key Format Examples

**Supabase Project URL:**
```
https://abcdefghijklmnop.supabase.co
```

**Supabase Keys (both look similar):**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0
```

**Anthropic Key:**
```
sk-ant-api03-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## When You Have All Keys

Send them to me and I'll:
1. Update your `.env.local` file
2. Verify everything is set up correctly
3. Help you start the development server!

