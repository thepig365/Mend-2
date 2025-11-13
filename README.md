# Mend - Self Reconciliation Platform

An emotional healing ecosystem that unites AI-guided digital reflection with real-world art therapy and community connection.

## Features

- **Emotion Intelligence**: AI-powered emotional understanding with 14 emotion types
- **AI Reflections**: Claude-powered personalized reflections based on your emotions
- **Mood Tracking**: Track your emotional journey with intensity levels and notes
- **Reflection Library**: Browse, search, and filter all your reflections
- **Christian Mode**: Optional Scripture and prayer guidance
- **Dashboard**: View statistics, mood trends, and recent reflections

## Voice Journaling (Beta)

- Record your emotions directly in the journal using the built-in voice recorder
- Audio is securely transcribed with OpenAI Whisper (`OPENAI_API_KEY` required)
- The transcript autofills your journal entry for editing before reflection
- Mend analyses tone (crying, yelling, trembling, etc.) and feeds it into the AI reflection
- Future phases will add tone detection and audio playback for reflections

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes + Supabase (PostgreSQL, Auth, Storage)
- **AI**: Anthropic Claude API
- **Database**: Supabase (PostgreSQL)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Anthropic API key

### Installation

1. Clone the repository:
```bash
cd /Users/leonzhmac/Mend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
ANTHROPIC_API_KEY=your_anthropic_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Set up the database:
   - Create a new Supabase project
   - Run the migrations in `supabase/migrations/`:
     - `001_initial_schema.sql`
     - `002_seed_content.sql`

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
Mend/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth routes (login, signup)
│   ├── (dashboard)/       # Protected dashboard routes
│   ├── api/               # API routes
│   └── layout.tsx
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── dashboard/        # Dashboard components
│   ├── reflection/       # Reflection UI components
│   ├── mood/            # Mood tracking components
│   └── library/          # Reflection library components
├── lib/                   # Core libraries
│   ├── ai/               # Claude API integration
│   ├── db/               # Supabase queries
│   ├── emotions/         # Emotion matrix & taxonomy
│   └── supabase/         # Supabase client setup
├── types/                 # TypeScript definitions
├── supabase/             # Database migrations
└── public/                # Static assets
```

## Database Schema

- **users**: User profiles (extends Supabase auth.users)
- **reflections**: AI-generated reflections
- **mood_entries**: Daily mood tracking entries
- **content_library**: Scripture, quotes, poetry, music, art
- **emotion_matrix**: Emotion-to-content mapping

## Key Features Implementation

### Emotion System
- 14 emotion types focused on negative emotions: disappointment, regret, anxiety, fear, loneliness, sadness, envy, resentment, guilt, shame, anger, betrayal, grief, despair
- Emotion detection from natural language input
- Emotion-specific AI prompts and content curation

### AI Integration
- Claude API for generating empathetic 3-paragraph reflections
- Emotion-specific system prompts
- Optional Christian mode with Scripture integration

### Mood Tracking
- Visual emotion picker
- Intensity slider (1-10)
- Optional notes
- Historical trend visualization

### Reflection Library
- Grid and list view modes
- Emotion-based filtering
- Full-text search
- Download reflection cards as images

## Development

### Run development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
npm start
```

### Lint
```bash
npm run lint
```

## Environment Variables

See `.env.local.example` for required environment variables.

## License

Private project - All rights reserved

## Support

For issues or questions, please contact the development team.

