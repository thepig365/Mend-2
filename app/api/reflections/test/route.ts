import { generateReflection } from '@/lib/ai/provider';
import { mapEmotionFromInput, getEmotionConfig } from '@/lib/emotions/config';
import { createClient } from '@/lib/supabase/server';
import { createReflection } from '@/lib/db/queries';
import { NextResponse } from 'next/server';

// Test mode API - saves reflections for spiritual muscle building
export async function POST(request: Request) {
  try {
    // Check if any AI provider is configured
    const hasOpenAI = !!process.env.OPENAI_API_KEY;
    const hasAnthropic = !!process.env.ANTHROPIC_API_KEY;
    
    if (!hasOpenAI && !hasAnthropic) {
      console.error('No AI provider configured');
      return NextResponse.json(
        { 
          error: 'AI service is not configured. Please add OPENAI_API_KEY or ANTHROPIC_API_KEY to your .env.local file.',
          help: 'Get OpenAI key: https://platform.openai.com/api-keys | Get Anthropic key: https://console.anthropic.com'
        },
        { status: 500 }
      );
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

    if (!emotionConfig) {
      return NextResponse.json(
        { error: `Invalid emotion: ${detectedEmotion}` },
        { status: 400 }
      );
    }

    const aiSummary = await generateReflection(
      detectedEmotion,
      userInput || null,
      christianMode || false
    );

    // Try to save reflection if Supabase is configured
    let savedReflection = null;
    
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      try {
        const supabase = await createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          // User is authenticated, save to database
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
      } catch (supabaseError) {
        console.warn('Supabase error, creating temporary reflection:', supabaseError);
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
    console.error('Error creating test reflection:', error);
    const errorMessage = error.message || 'Failed to create reflection';
    const errorDetails = error.cause || error.stack;
    
    // Log full error for debugging
    if (errorDetails) {
      console.error('Error details:', errorDetails);
    }
    
    return NextResponse.json(
      { 
        error: errorMessage,
        details: process.env.NODE_ENV === 'development' ? errorDetails : undefined
      },
      { status: 500 }
    );
  }
}

