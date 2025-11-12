# Mend Platform Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Supabase**
   - Create a new project at https://supabase.com
   - Go to SQL Editor and run the migrations:
     - `supabase/migrations/001_initial_schema.sql`
     - `supabase/migrations/002_seed_content.sql`
   - Get your project URL and anon key from Settings > API

3. **Get Anthropic API Key**
   - Sign up at https://console.anthropic.com
   - Create an API key

4. **Configure Environment Variables**
   Create `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ANTHROPIC_API_KEY=your_anthropic_api_key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

5. **Run Development Server**
   ```bash
   npm run dev
   ```

6. **Access the App**
   - Open http://localhost:3000
   - Sign up for a new account
   - Start creating reflections!

## Database Setup Details

### Running Migrations

1. In Supabase Dashboard, go to SQL Editor
2. Copy and paste the contents of `001_initial_schema.sql`
3. Run the query
4. Repeat for `002_seed_content.sql`

### Verifying Setup

After running migrations, verify these tables exist:
- `users`
- `reflections`
- `mood_entries`
- `content_library`
- `emotion_matrix`

## Features Implemented

✅ User authentication (email/password)
✅ Emotion detection and classification (11 emotions)
✅ AI-powered reflection generation (Claude API)
✅ Mood tracking with intensity levels
✅ Reflection library with search and filters
✅ Dashboard with statistics and trends
✅ Christian mode toggle
✅ Download reflection cards
✅ Responsive design

## Next Steps (Future Phases)

- [ ] Social authentication (Google, Apple)
- [ ] Audio/listening mode
- [ ] Music integration
- [ ] Bayview Hub integration
- [ ] Art therapy features
- [ ] Community features
- [ ] Mobile apps

## Troubleshooting

### Database Connection Issues
- Verify Supabase URL and keys are correct
- Check that migrations ran successfully
- Ensure RLS policies are enabled

### AI Generation Fails
- Verify Anthropic API key is valid
- Check API rate limits
- Review error logs in browser console

### Authentication Issues
- Clear browser cookies
- Verify Supabase auth is enabled
- Check that user trigger function exists

## Support

For issues, check:
1. Browser console for errors
2. Supabase logs
3. Next.js terminal output

