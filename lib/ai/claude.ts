import Anthropic from '@anthropic-ai/sdk';
import { Emotion, VoiceEmotionHints } from '@/types';
import { getAIPromptTemplate } from '../emotions/prompts';
import { BibleVerse } from '../emotions/scripture';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

function buildToneContext(hints?: VoiceEmotionHints): string {
  if (!hints) return '';
  const parts: string[] = [];
  if (hints.primaryEmotion) {
    parts.push(`Primary tone detected: ${hints.primaryEmotion}.`);
  }
  parts.push(`Intensity score: ${Math.round((hints.intensity ?? 0) * 100)}%.`);
  if (hints.vocalCues?.length) {
    parts.push(`Vocal cues: ${hints.vocalCues.join(', ')}.`);
  }
  if (hints.summary) {
    parts.push(`Summary: ${hints.summary}`);
  }
  parts.push(
    'Respond in a way that acknowledges these cues (if there is sobbing, trembling, or howling grief, be especially gentle; if yelling or bitterness, remain calm, validate intensity, and ensure emotional safety).'
  );
  return parts.join(' ');
}

export async function generateReflection(
  emotion: Emotion,
  userInput: string | null,
  christianMode: boolean = false,
  bibleVerse?: BibleVerse,
  voiceHints?: VoiceEmotionHints
): Promise<string> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY is not configured. Please set it in your environment variables.');
  }

  const systemPrompt = getAIPromptTemplate(emotion, christianMode, bibleVerse);
  const toneContext = buildToneContext(voiceHints);
  
  const userMessage = userInput
    ? `The user has shared: "${userInput}". Please create a personalized reflection based on this.${toneContext ? `\n\nVoice analysis: ${toneContext}` : ''}`
    : `Please create a reflection for someone feeling ${emotion}.${toneContext ? `\n\nVoice analysis: ${toneContext}` : ''}`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 1000,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: userMessage,
        },
      ],
    });

    if (!message.content || message.content.length === 0) {
      throw new Error('Empty response from Claude API');
    }

    const content = message.content[0];
    if (content.type === 'text') {
      return content.text;
    }
    
    throw new Error('Unexpected response format from Claude API');
  } catch (error: any) {
    console.error('Error generating reflection:', error);
    
    // Provide more specific error messages
    if (error.status === 401) {
      throw new Error('Invalid API key. Please check your ANTHROPIC_API_KEY configuration.');
    } else if (error.status === 429) {
      throw new Error('Rate limit exceeded. Please try again in a moment.');
    } else if (error.status === 500) {
      throw new Error('AI service is temporarily unavailable. Please try again later.');
    } else if (error.message) {
      throw new Error(`Failed to generate reflection: ${error.message}`);
    }
    
    throw new Error('Failed to generate reflection. Please try again.');
  }
}

