export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): { valid: boolean; error?: string } {
  if (password.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters' };
  }
  return { valid: true };
}

export function validateEmotion(emotion: string): boolean {
  const validEmotions = [
    'disappointment',
    'regret',
    'anxiety',
    'fear',
    'loneliness',
    'sadness',
    'envy',
    'resentment',
    'guilt',
    'shame',
    'anger',
    'betrayal',
    'grief',
    'despair',
  ];
  return validEmotions.includes(emotion.toLowerCase());
}

export function validateIntensity(intensity: number): boolean {
  return intensity >= 1 && intensity <= 10;
}

