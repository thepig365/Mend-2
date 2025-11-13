import { createClient } from '@/lib/supabase/server';
import { generateReflection } from '@/lib/ai/provider';
import { createReflection } from '@/lib/db/queries';
import { mapEmotionFromInput, getEmotionConfig } from '@/lib/emotions/config';
import { Emotion, VoiceEmotionHints } from '@/types';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Check if Supabase is configured
    const supabaseConfigured = !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

    const body = await request.json();
    const { userInput, emotion, christianMode, emotionHints } = body as {
      userInput?: string | null;
      emotion?: Emotion | null;
      christianMode?: boolean;
      emotionHints?: VoiceEmotionHints | null;
    };

    if (!userInput && !emotion && !(emotionHints?.primaryEmotion)) {
      return NextResponse.json(
        { error: 'Either userInput or emotion is required' },
        { status: 400 }
      );
    }

    const detectedEmotion =
      emotionHints?.primaryEmotion ||
      emotion ||
      mapEmotionFromInput(userInput || '');
    const emotionConfig = getEmotionConfig(detectedEmotion);

    // Get user's Christian mode preference if authenticated
    let useChristianMode = christianMode ?? false;
    if (user && supabaseConfigured) {
      try {
        const { data: userProfile } = await supabase
          .from('users')
          .select('christian_mode')
          .eq('id', user.id)
          .single();
        useChristianMode = christianMode ?? userProfile?.christian_mode ?? false;
      } catch (e) {
        // Use provided christianMode if user profile fetch fails
      }
    }

    const aiSummary = await generateReflection(
      detectedEmotion,
      userInput || null,
      useChristianMode,
      emotionHints || null
    );

    // Try to save reflection if user is authenticated and Supabase is configured
    let savedReflection = null;
    if (user && supabaseConfigured) {
      try {
        savedReflection = await createReflection(
          user.id,
          detectedEmotion,
          userInput || null,
          aiSummary,
          emotionConfig.reflectionType
        );
      } catch (dbError: any) {
        console.error('Error saving reflection to database:', dbError);
        // Fall through to create temporary reflection
      }
    }

    // If we couldn't save to database, create a temporary reflection
    if (!savedReflection) {
      savedReflection = {
        id: 'temp-' + Date.now(),
        emotion: detectedEmotion,
        user_input: userInput || null,
        ai_summary: aiSummary,
        reflection_type: emotionConfig.reflectionType,
        created_at: new Date().toISOString(),
      };
    }

    return NextResponse.json({ reflection: savedReflection });
  } catch (error: any) {
    console.error('Error creating reflection:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create reflection' },
      { status: 500 }
    );
  }
}

