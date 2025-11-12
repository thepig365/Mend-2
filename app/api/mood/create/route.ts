import { createClient } from '@/lib/supabase/server';
import { createMoodEntry } from '@/lib/db/queries';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { emotion, intensity, notes } = body;

    if (!emotion || !intensity) {
      return NextResponse.json(
        { error: 'Emotion and intensity are required' },
        { status: 400 }
      );
    }

    if (intensity < 1 || intensity > 10) {
      return NextResponse.json(
        { error: 'Intensity must be between 1 and 10' },
        { status: 400 }
      );
    }

    const moodEntry = await createMoodEntry(user.id, emotion, intensity, notes || null);

    return NextResponse.json({ moodEntry });
  } catch (error: any) {
    console.error('Error creating mood entry:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create mood entry' },
      { status: 500 }
    );
  }
}

