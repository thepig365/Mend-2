import { Emotion, VoiceEmotionHints } from '@/types';
import { generateReflection as generateOpenAI } from './openai';
import { generateReflection as generateClaude } from './claude';
import { getRandomBibleVerse } from '@/lib/emotions/scripture';

export type AIProvider = 'openai' | 'anthropic';

/**
 * Get the AI provider from environment variable or default to OpenAI
 */
export function getAIProvider(): AIProvider {
  const provider = process.env.AI_PROVIDER?.toLowerCase();
  if (provider === 'anthropic' || provider === 'claude') {
    return 'anthropic';
  }
  // Default to OpenAI
  return 'openai';
}

/**
 * Generate a reflection using the configured AI provider
 */
export async function generateReflection(
  emotion: Emotion,
  userInput: string | null,
  christianMode: boolean = false,
  voiceHints?: VoiceEmotionHints | null
): Promise<string> {
  const provider = getAIProvider();
  
  // Check if the required API key is configured
  if (provider === 'openai' && !process.env.OPENAI_API_KEY) {
    throw new Error(
      'OPENAI_API_KEY is not configured. Please set it in your .env.local file. ' +
      'Get your key from https://platform.openai.com/api-keys'
    );
  }
  
  if (provider === 'anthropic' && !process.env.ANTHROPIC_API_KEY) {
    throw new Error(
      'ANTHROPIC_API_KEY is not configured. Please set it in your .env.local file. ' +
      'Get your key from https://console.anthropic.com'
    );
  }

  // Get Bible verse if Christian mode
  const bibleVerse = christianMode ? getRandomBibleVerse(emotion) : undefined;

  try {
    if (provider === 'openai') {
      return await generateOpenAI(emotion, userInput, christianMode, bibleVerse, voiceHints || undefined);
    } else {
      return await generateClaude(emotion, userInput, christianMode, bibleVerse, voiceHints || undefined);
    }
  } catch (error: any) {
    // If one provider fails and we have the other configured, try fallback
    if (provider === 'openai' && process.env.ANTHROPIC_API_KEY) {
      console.warn('OpenAI failed, falling back to Anthropic:', error.message);
      try {
        return await generateClaude(emotion, userInput, christianMode, bibleVerse, voiceHints || undefined);
      } catch (fallbackError) {
        throw error; // Throw original error
      }
    } else if (provider === 'anthropic' && process.env.OPENAI_API_KEY) {
      console.warn('Anthropic failed, falling back to OpenAI:', error.message);
      try {
        return await generateOpenAI(emotion, userInput, christianMode, bibleVerse, voiceHints || undefined);
      } catch (fallbackError) {
        throw error; // Throw original error
      }
    }
    throw error;
  }
}

