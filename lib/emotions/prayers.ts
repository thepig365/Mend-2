import { Emotion } from '@/types';

export const PRAYERS_BY_EMOTION: Record<Emotion, string> = {
  // Light
  disappointment: `Heavenly Father, I come before You feeling disappointed and let down. Please help me to accept what has happened and to find meaning in this experience. Guide me to see Your hand at work even in difficult moments, and help me to move forward with grace and resilience. In Jesus' name, Amen.`,

  // Light-Medium
  regret: `Heavenly Father, I am burdened by regret over past choices and actions. Please help me to learn from these experiences and to forgive myself. Show me how to make amends where possible, and grant me the wisdom to move forward without being weighed down by the past. In Jesus' name, Amen.`,

  anxiety: `Heavenly Father, I come before You with a heart full of worry and anxiety. Please calm my troubled mind and grant me Your peace that surpasses all understanding. Help me to trust in Your perfect plan and to cast all my cares upon You, knowing that You care for me deeply. In Jesus' name, Amen.`,

  // Medium
  fear: `Heavenly Father, I am overwhelmed by fear and uncertainty. Please replace my fear with Your perfect love and give me courage to face what lies ahead. Remind me that You are with me always and that I have nothing to fear when I trust in You. In Jesus' name, Amen.`,

  loneliness: `Heavenly Father, I feel isolated and alone. Please remind me that You are always with me and that You will never leave nor forsake me. Help me to reach out to others and to build meaningful connections. Fill the empty spaces in my heart with Your presence and love. In Jesus' name, Amen.`,

  sadness: `Heavenly Father, my heart is heavy with sadness. Please comfort me in this difficult time and help me to remember that weeping may last for the night, but joy comes in the morning. Surround me with Your love and give me strength to face each day. Help me to find hope in You. In Jesus' name, Amen.`,

  // Medium-Heavy
  envy: `Heavenly Father, I struggle with envy and comparison. Please help me to focus on the unique path You have for me and to be grateful for my own blessings. Remove the spirit of comparison from my heart and help me to celebrate others while finding contentment in You. In Jesus' name, Amen.`,

  resentment: `Heavenly Father, I am holding onto resentment and bitterness. Please help me to release these feelings and to forgive those who have hurt me. Free me from the burden of holding grudges, and help me to experience the peace that comes with letting go. In Jesus' name, Amen.`,

  guilt: `Heavenly Father, I come to You burdened by guilt and regret. Please forgive me for my mistakes and help me to forgive myself. Wash me clean with Your grace and help me to learn from this experience. Guide me to make amends where possible and to move forward in Your love and mercy. In Jesus' name, Amen.`,

  // Heavy
  shame: `Heavenly Father, I feel unworthy and ashamed. Please remind me of my true identity in You—that I am fearfully and wonderfully made, and that there is no condemnation for those in Christ Jesus. Help me to separate my actions from my worth and to receive Your unconditional love. In Jesus' name, Amen.`,

  anger: `Heavenly Father, I am struggling with anger and frustration. Please help me to understand what lies beneath this emotion and to express it in healthy ways. Give me wisdom to respond rather than react, and help me to channel this energy constructively. Grant me Your peace and self-control. In Jesus' name, Amen.`,

  betrayal: `Heavenly Father, my heart is broken by betrayal and the pain of broken trust. Please heal my wounded heart and help me to process this deep hurt. Give me the strength to forgive, even when it's difficult, and help me to rebuild trust in You and in healthy relationships. In Jesus' name, Amen.`,

  // Very Heavy
  grief: `Heavenly Father, my heart is heavy with loss and sorrow. Please comfort me in this time of grief and surround me with Your loving presence. Help me to find strength in You and to remember that You are near to the brokenhearted. Grant me peace and healing as I walk through this season of mourning. In Jesus' name, Amen.`,

  despair: `Heavenly Father, I feel hopeless and lost, as if I'm in a deep darkness. Please be my light in this darkness and help me to see even a glimmer of hope. Remind me that You are with me even in my darkest moments, and that this feeling will not last forever. Give me the strength to take one step at a time and to reach out for help. In Jesus' name, Amen.`,
};

export function getPrayerForEmotion(emotion: Emotion): string {
  return PRAYERS_BY_EMOTION[emotion];
}
