import { createClient } from '@/lib/supabase/server';
import { getRandomContentByEmotion } from '@/lib/db/queries';
import { Emotion } from '@/types';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const emotion = searchParams.get('emotion') as Emotion;
    const type = searchParams.get('type') || 'scripture';

    if (!emotion) {
      return NextResponse.json(
        { error: 'Emotion parameter is required' },
        { status: 400 }
      );
    }

    // Check if Supabase is configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      // Return null content if Supabase is not configured
      return NextResponse.json({ content: null });
    }

    const content = await getRandomContentByEmotion(emotion, type);

    if (!content) {
      return NextResponse.json({ content: null });
    }

    return NextResponse.json({ content });
  } catch (error: any) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('Error fetching content:', error);
    }
    // Return null instead of error to allow app to continue
    return NextResponse.json({ content: null });
  }
}

