# Fix Signup Email Confirmation Issue

## Problem
Users can't sign in after creating an account because:
1. Email confirmation is required by Supabase
2. Confirmation emails aren't being received
3. User is redirected to dashboard before confirming email

## Solutions

### Option 1: Disable Email Confirmation (Development)
1. Go to Supabase Dashboard
2. Authentication → Settings
3. Disable "Enable email confirmations"
4. Save changes

### Option 2: Handle Email Confirmation in App
- Show message after signup: "Check your email to confirm"
- Don't redirect to dashboard until email is confirmed
- Add resend confirmation email feature

### Option 3: Check Supabase Email Settings
- Verify SMTP is configured
- Check spam folder
- Verify email address is correct

Let me update the signup form to handle this better.

