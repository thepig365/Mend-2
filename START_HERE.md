# 🚀 Mend Platform - Start Here

## ✅ What's Done
- ✅ Node.js installed
- ✅ Dependencies installed
- ✅ Environment file created

## 📋 What You Need to Do

### Step 1: Get Supabase Keys (5-10 minutes)

1. **Create Supabase account/project:**
   - Go to https://supabase.com
   - Create new project
   - See `supabase-setup-guide.md` for detailed steps

2. **Get your keys:**
   - Settings → API
   - Copy Project URL, anon key, and service_role key

3. **Add to `.env.local`:**
   ```bash
   nano .env.local
   # or
   open -a TextEdit .env.local
   ```

4. **Run database migrations:**
   - See `supabase-setup-guide.md` Step 3
   - Copy/paste SQL from `supabase/migrations/` folder

### Step 2: Get Anthropic API Key (2-3 minutes)

1. **Create account:**
   - Go to https://console.anthropic.com
   - Sign up/Login

2. **Create API key:**
   - Go to API Keys section
   - Create new key
   - Copy it

3. **Add to `.env.local`:**
   ```env
   ANTHROPIC_API_KEY=sk-ant-xxxxx...
   ```

### Step 3: Validate Setup

Run this to check everything:
```bash
cd /Users/leonzhmac/Mend
./validate-setup.sh
```

### Step 4: Start the App! 🎉

```bash
npm run dev
```

Open http://localhost:3000

## 📚 Helpful Files

- `supabase-setup-guide.md` - Detailed Supabase setup
- `anthropic-setup-guide.md` - Anthropic API setup
- `QUICK_SETUP_GUIDE.md` - Quick reference
- `check-env.js` - Validate environment variables

## 🆘 Need Help?

Run validation:
```bash
./validate-setup.sh
```

Check environment:
```bash
node check-env.js
```

---

**When you have your API keys ready, let me know and I'll help you verify everything!**

