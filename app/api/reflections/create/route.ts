import { createClient } from '@/lib/supabase/server';
import { generateReflection } from '@/lib/ai/provider';
import { createReflection } from '@/lib/db/queries';
import { mapEmotionFromInput, getEmotionConfig } from '@/lib/emotions/config';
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
    const { userInput, emotion, christianMode } = body;

    if (!userInput && !emotion) {
      return NextResponse.json(
        { error: 'Either userInput or emotion is required' },
        { status: 400 }
      );
    }

    const detectedEmotion = emotion || mapEmotionFromInput(userInput);
    const emotionConfig = getEmotionConfig(detectedEmotion);

    // Get user's Christian mode preference
    const { data: userProfile } = await supabase
      .from('users')
      .select('christian_mode')
      .eq('id', user.id)
      .single();

    const useChristianMode = christianMode ?? userProfile?.christian_mode ?? false;

    const aiSummary = await generateReflection(
      detectedEmotion,
      userInput || null,
      useChristianMode
    );

    const reflection = await createReflection(
      user.id,
      detectedEmotion,
      userInput || null,
      aiSummary,
      emotionConfig.reflectionType
    );

    return NextResponse.json({ reflection });
  } catch (error: any) {
    console.error('Error creating reflection:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create reflection' },
      { status: 500 }
    );
  }
}

