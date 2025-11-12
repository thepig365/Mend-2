// Emotions ranked from light to heavy
export type Emotion =
  | 'disappointment'    // Light
  | 'regret'            // Light-Medium
  | 'anxiety'           // Light-Medium
  | 'fear'              // Medium
  | 'loneliness'        // Medium
  | 'sadness'           // Medium
  | 'envy'              // Medium-Heavy
  | 'resentment'        // Medium-Heavy
  | 'guilt'             // Medium-Heavy
  | 'shame'             // Heavy
  | 'anger'             // Heavy
  | 'betrayal'          // Heavy
  | 'grief'             // Very Heavy
  | 'despair';          // Very Heavy

export interface EmotionConfig {
  label: string;
  emoji: string;
  color: string;
  reflectionType: string;
  description: string;
}

export interface Reflection {
  id: string;
  userId: string;
  emotion: Emotion;
  userInput: string | null;
  aiSummary: string;
  reflectionType: string;
  createdAt: string;
  updatedAt: string;
}

export interface MoodEntry {
  id: string;
  userId: string;
  emotion: Emotion;
  intensity: number;
  notes: string | null;
  createdAt: string;
}

export interface ContentItem {
  id: string;
  type: 'scripture' | 'quote' | 'poetry' | 'music' | 'art';
  emotionTags: Emotion[];
  content: any;
  metadata: any;
}

