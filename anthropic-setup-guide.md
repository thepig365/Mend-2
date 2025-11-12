# Anthropic Claude API Setup Guide

## Get Your API Key

### Step 1: Create Account

1. Go to https://console.anthropic.com
2. Click "Sign Up" or "Log In"
3. Complete registration/login

### Step 2: Create API Key

1. Once logged in, go to **API Keys** section
2. Click **"Create Key"**
3. Give it a name (e.g., "Mend Platform")
4. Copy the key immediately (you won't see it again!)

### Step 3: Add to Environment

Add to your `.env.local`:
```env
ANTHROPIC_API_KEY=sk-ant-xxxxx...
```

### Pricing & Limits

- Claude API uses pay-as-you-go pricing
- Check current pricing at: https://www.anthropic.com/pricing
- Free tier may be available for testing

### Verify It Works

After adding the key, you can test it:
```bash
cd /Users/leonzhmac/Mend
npm run dev
```

Try creating a reflection - if it works, your API key is valid!

### Troubleshooting

**Invalid API key error?**
- Make sure you copied the entire key (starts with `sk-ant-`)
- No extra spaces before/after
- Key is active in Anthropic console

**Rate limit errors?**
- Check your Anthropic account limits
- May need to add payment method for higher limits

