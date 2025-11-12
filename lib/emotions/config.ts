import { Emotion, EmotionConfig } from '@/types';

// Emotions ranked from light to heavy (negative emotions only)
export const EMOTIONS: Emotion[] = [
  'disappointment',  // Light
  'regret',          // Light-Medium
  'anxiety',         // Light-Medium
  'fear',            // Medium
  'loneliness',      // Medium
  'sadness',         // Medium
  'envy',            // Medium-Heavy
  'resentment',      // Medium-Heavy
  'guilt',           // Medium-Heavy
  'shame',           // Heavy
  'anger',           // Heavy
  'betrayal',        // Heavy
  'grief',           // Very Heavy
  'despair',         // Very Heavy
];

export const EMOTION_CONFIG: Record<Emotion, EmotionConfig> = {
  // Light
  disappointment: {
    label: 'Disappointment',
    emoji: '😞',
    color: '#94a3b8',
    reflectionType: 'acceptance',
    description: 'Feeling let down or unsatisfied',
  },
  
  // Light-Medium
  regret: {
    label: 'Regret',
    emoji: '😔',
    color: '#a78bfa',
    reflectionType: 'learning',
    description: 'Wishing you had done something differently',
  },
  anxiety: {
    label: 'Anxiety',
    emoji: '😰',
    color: '#3b82f6',
    reflectionType: 'grounding',
    description: 'Feeling worried, nervous, or overwhelmed',
  },
  
  // Medium
  fear: {
    label: 'Fear',
    emoji: '😨',
    color: '#6366f1',
    reflectionType: 'courage',
    description: 'Feeling afraid or terrified',
  },
  loneliness: {
    label: 'Loneliness',
    emoji: '🌙',
    color: '#f59e0b',
    reflectionType: 'connection',
    description: 'Feeling isolated or disconnected',
  },
  sadness: {
    label: 'Sadness',
    emoji: '💔',
    color: '#64748b',
    reflectionType: 'comfort',
    description: 'Feeling down or blue',
  },
  
  // Medium-Heavy
  envy: {
    label: 'Envy',
    emoji: '😤',
    color: '#8b5cf6',
    reflectionType: 'contentment',
    description: 'Wanting what others have',
  },
  resentment: {
    label: 'Resentment',
    emoji: '😠',
    color: '#a855f7',
    reflectionType: 'forgiveness',
    description: 'Holding onto past hurts and bitterness',
  },
  guilt: {
    label: 'Guilt',
    emoji: '🌿',
    color: '#8b5cf6',
    reflectionType: 'forgiveness',
    description: 'Feeling responsible for wrongdoing',
  },
  
  // Heavy
  shame: {
    label: 'Shame',
    emoji: '😳',
    color: '#a855f7',
    reflectionType: 'self-compassion',
    description: 'Feeling unworthy or fundamentally flawed',
  },
  anger: {
    label: 'Anger',
    emoji: '🔥',
    color: '#ef4444',
    reflectionType: 'release',
    description: 'Feeling frustrated, enraged, or furious',
  },
  betrayal: {
    label: 'Betrayal',
    emoji: '💔',
    color: '#dc2626',
    reflectionType: 'healing',
    description: 'Feeling deceived or let down by someone you trusted',
  },
  
  // Very Heavy
  grief: {
    label: 'Grief',
    emoji: '💧',
    color: '#6366f1',
    reflectionType: 'meaning-making',
    description: 'Experiencing profound loss or deep sorrow',
  },
  despair: {
    label: 'Despair',
    emoji: '😢',
    color: '#1e293b',
    reflectionType: 'hope-restoration',
    description: 'Feeling hopeless, lost, or without purpose',
  },
};

export function getEmotionConfig(emotion: Emotion): EmotionConfig {
  return EMOTION_CONFIG[emotion];
}

export function mapEmotionFromInput(input: string): Emotion {
  const lower = input.toLowerCase();
  
  // Light
  if (/\b(disappointed|disappointment|let down|unsatisfied|disillusioned)\b/.test(lower)) {
    return 'disappointment';
  }
  
  // Light-Medium
  if (/\b(regret|regretful|wish i had|should have|could have)\b/.test(lower)) {
    return 'regret';
  }
  if (/\b(anxious|worried|nervous|tense|stressed|overwhelmed|panic|uneasy)\b/.test(lower)) {
    return 'anxiety';
  }
  
  // Medium
  if (/\b(fear|afraid|terrified|scared|frightened|dread|horror)\b/.test(lower)) {
    return 'fear';
  }
  if (/\b(lonely|loneliness|isolated|disconnected|alone|abandoned|empty)\b/.test(lower)) {
    return 'loneliness';
  }
  if (/\b(sad|sadness|down|blue|depressed|melancholy|sorrowful|unhappy)\b/.test(lower)) {
    return 'sadness';
  }
  
  // Medium-Heavy
  if (/\b(envy|envious|jealous|jealousy|covet|wanting what others have)\b/.test(lower)) {
    return 'envy';
  }
  if (/\b(resentment|resentful|bitter|bitterness|holding a grudge|unforgiving)\b/.test(lower)) {
    return 'resentment';
  }
  if (/\b(guilt|guilty|culpable|responsible for|at fault)\b/.test(lower)) {
    return 'guilt';
  }
  
  // Heavy
  if (/\b(shame|ashamed|humiliated|disgraced|unworthy|worthless|disgusted with self)\b/.test(lower)) {
    return 'shame';
  }
  if (/\b(angry|anger|rage|furious|irritated|frustrated|resentful|hostile)\b/.test(lower)) {
    return 'anger';
  }
  if (/\b(betrayal|betrayed|deceived|backstabbed|let down by|trust broken)\b/.test(lower)) {
    return 'betrayal';
  }
  
  // Very Heavy
  if (/\b(grief|grieving|loss|mourning|bereavement|devastated by loss)\b/.test(lower)) {
    return 'grief';
  }
  if (/\b(despair|hopeless|without hope|lost|purposeless|defeated|giving up)\b/.test(lower)) {
    return 'despair';
  }
  
  // Default to sadness if no match (medium-level emotion)
  return 'sadness';
}
