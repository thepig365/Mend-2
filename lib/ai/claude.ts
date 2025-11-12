import Anthropic from '@anthropic-ai/sdk';
import { Emotion } from '@/types';
import { getAIPromptTemplate } from '../emotions/prompts';
import { BibleVerse } from '../emotions/scripture';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function generateReflection(
  emotion: Emotion,
  userInput: string | null,
  christianMode: boolean = false,
  bibleVerse?: BibleVerse
): Promise<string> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY is not configured. Please set it in your environment variables.');
  }

  const systemPrompt = getAIPromptTemplate(emotion, christianMode, bibleVerse);
  
  const userMessage = userInput
    ? `The user has shared: "${userInput}". Please create a personalized reflection based on this.`
    : `Please create a reflection for someone feeling ${emotion}.`;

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

