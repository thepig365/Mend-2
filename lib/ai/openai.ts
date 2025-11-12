import OpenAI from 'openai';
import { Emotion } from '@/types';
import { getAIPromptTemplate } from '../emotions/prompts';
import { BibleVerse } from '../emotions/scripture';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function generateReflection(
  emotion: Emotion,
  userInput: string | null,
  christianMode: boolean = false,
  bibleVerse?: BibleVerse
): Promise<string> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not configured. Please set it in your environment variables.');
  }

  const systemPrompt = getAIPromptTemplate(emotion, christianMode, bibleVerse);
  
  const userMessage = userInput
    ? `The user has shared: "${userInput}". Please create a personalized reflection based on this.`
    : `Please create a reflection for someone feeling ${emotion}.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o', // GPT-4 Optimized - excellent for emotional intelligence
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: userMessage,
        },
      ],
      max_tokens: 1000,
      temperature: 0.7, // Balanced creativity and consistency
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('Empty response from OpenAI API');
    }

    return content.trim();
  } catch (error: any) {
    console.error('Error generating reflection:', error);
    
    // Provide more specific error messages
    if (error.status === 401) {
      throw new Error('Invalid API key. Please check your OPENAI_API_KEY configuration.');
    } else if (error.status === 429) {
      throw new Error('Rate limit exceeded. Please try again in a moment.');
    } else if (error.status === 500 || error.status === 503) {
      throw new Error('AI service is temporarily unavailable. Please try again later.');
    } else if (error.message) {
      throw new Error(`Failed to generate reflection: ${error.message}`);
    }
    
    throw new Error('Failed to generate reflection. Please try again.');
  }
}

