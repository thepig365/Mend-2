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

export interface VoiceEmotionHints {
  primaryEmotion: Emotion | null;
  intensity: number; // 0-1 scale
  vocalCues: string[];
  summary: string;
}

export interface Reflection {
  id: string;
  user_id?: string;
  emotion: Emotion;
  user_input: string | null;
  ai_summary: string;
  reflection_type: string;
  created_at: string;
  updated_at?: string;
  emotion_hints?: VoiceEmotionHints | null;
}

export interface MoodEntry {
  id: string;
  userId: string;
  emotion: Emotion;
  intensity: number;
  notes: string | null;
  created_at: string;
}

export interface ContentItem {
  id: string;
  type: 'scripture' | 'quote' | 'poetry' | 'music' | 'art';
  emotionTags: Emotion[];
  content: any;
  metadata: any;
}

