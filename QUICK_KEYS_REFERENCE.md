# Quick API Keys Reference

## Supabase - What You Need

In Supabase Dashboard → Settings → API:

1. **Project URL** (publishable)
   - Copy the full URL
   - Goes in: `NEXT_PUBLIC_SUPABASE_URL`

2. **anon public key** (publishable)
   - Under "Project API keys" → `anon` `public`
   - Goes in: `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. **service_role secret key** (SECRET!)
   - Under "Project API keys" → `service_role` `secret`
   - Goes in: `SUPABASE_SERVICE_ROLE_KEY`
   - ⚠️ Keep this private!

## Anthropic - What You Need

1. Go to https://console.anthropic.com
2. Create API key
3. Copy the key (starts with `sk-ant-`)
4. Goes in: `ANTHROPIC_API_KEY`
   - ⚠️ Keep this private!

## Quick Checklist

- [ ] Supabase Project URL
- [ ] Supabase anon public key (publishable)
- [ ] Supabase service_role secret key (SECRET)
- [ ] Anthropic API key (SECRET)

## Key Types Summary

**Publishable** (safe for client/browser):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

**Secret** (server-side only):
- `SUPABASE_SERVICE_ROLE_KEY`
- `ANTHROPIC_API_KEY`

See `API_KEYS_EXPLAINED.md` for detailed explanation.

