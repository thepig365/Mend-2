# How to Disable Email Confirmation in Supabase

## Step-by-Step Instructions

### Method 1: Supabase Dashboard (Easiest)

1. **Go to Supabase Dashboard**
   - https://supabase.com/dashboard
   - Log in to your account

2. **Select Your Project**
   - Click on your project (jywkibogmahqhvirgtmv)

3. **Go to Authentication Settings**
   - Click **"Authentication"** in the left sidebar
   - Click **"Settings"** (or the gear icon ⚙️)

4. **Disable Email Confirmation**
   - Scroll down to find **"Auth"** section
   - Look for **"Enable email confirmations"**
   - **Toggle it OFF** (should be gray/unchecked)
   - Click **"Save"** at the bottom

5. **Verify**
   - The toggle should now be OFF
   - Try creating a new account - it should work immediately!

### Method 2: Check Current Settings

If you can't find the setting:
1. In Authentication → Settings
2. Look for sections:
   - **"User Management"**
   - **"Email Auth"**
   - **"Auth Providers"**
3. The setting might be under "Email Auth" or "User Management"

### Method 3: SQL Method (Alternative)

If the UI setting doesn't work, you can disable it via SQL:

1. Go to **SQL Editor** in Supabase
2. Run this query:
```sql
UPDATE auth.config 
SET enable_signup = true, 
    enable_email_confirmations = false;
```

## After Disabling

1. **Test Signup:**
   - Create a new account
   - Should redirect to dashboard immediately
   - No email needed!

2. **Existing Users:**
   - Users who already signed up but didn't confirm
   - You may need to manually confirm them in Supabase Dashboard
   - Or they can try signing up again with a different email

## Troubleshooting

**Can't find the setting?**
- Make sure you're in the correct project
- Check you have admin access
- Try refreshing the page

**Setting is already OFF but still requires confirmation?**
- Clear browser cache
- Try a different browser
- Check Supabase project logs

**Still having issues?**
- Check Supabase documentation
- Verify your project settings
- Contact Supabase support

