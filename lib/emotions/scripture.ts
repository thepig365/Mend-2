import { Emotion } from '@/types';

export interface BibleVerse {
  reference: string;
  text: string;
}

export const BIBLE_VERSES_BY_EMOTION: Record<Emotion, BibleVerse[]> = {
  // Light
  disappointment: [
    {
      reference: 'Romans 8:28',
      text: 'And we know that for those who love God all things work together for good, for those who are called according to his purpose.',
    },
    {
      reference: 'Proverbs 3:5-6',
      text: 'Trust in the Lord with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths.',
    },
  ],
  
  // Light-Medium
  regret: [
    {
      reference: 'Philippians 3:13-14',
      text: 'Brothers, I do not consider that I have made it my own. But one thing I do: forgetting what lies behind and straining forward to what lies ahead, I press on toward the goal for the prize of the upward call of God in Christ Jesus.',
    },
    {
      reference: 'Isaiah 43:18-19',
      text: 'Remember not the former things, nor consider the things of old. Behold, I am doing a new thing; now it springs forth, do you not perceive it?',
    },
  ],
  anxiety: [
    {
      reference: 'Philippians 4:6-7',
      text: 'Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.',
    },
    {
      reference: '1 Peter 5:7',
      text: 'Casting all your anxieties on him, because he cares for you.',
    },
    {
      reference: 'Matthew 6:34',
      text: 'Therefore do not be anxious about tomorrow, for tomorrow will be anxious for itself. Sufficient for the day is its own trouble.',
    },
  ],
  
  // Medium
  fear: [
    {
      reference: '2 Timothy 1:7',
      text: 'For God gave us a spirit not of fear but of power and love and self-control.',
    },
    {
      reference: 'Isaiah 41:10',
      text: 'Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you, I will uphold you with my righteous right hand.',
    },
    {
      reference: 'Psalm 27:1',
      text: 'The Lord is my light and my salvation; whom shall I fear? The Lord is the stronghold of my life; of whom shall I be afraid?',
    },
  ],
  loneliness: [
    {
      reference: 'Hebrews 13:5',
      text: 'Keep your life free from love of money, and be content with what you have, for he has said, "I will never leave you nor forsake you."',
    },
    {
      reference: 'Deuteronomy 31:6',
      text: 'Be strong and courageous. Do not fear or be in dread of them, for it is the Lord your God who goes with you. He will not leave you or forsake you.',
    },
    {
      reference: 'Psalm 68:6',
      text: 'God sets the lonely in families, he leads out the prisoners with singing; but the rebellious live in a sun-scorched land.',
    },
  ],
  sadness: [
    {
      reference: 'Psalm 30:5',
      text: 'For his anger is but for a moment, and his favor is for a lifetime. Weeping may tarry for the night, but joy comes with the morning.',
    },
    {
      reference: 'Psalm 147:3',
      text: 'He heals the brokenhearted and binds up their wounds.',
    },
    {
      reference: '2 Corinthians 1:3-4',
      text: 'Blessed be the God and Father of our Lord Jesus Christ, the Father of mercies and God of all comfort, who comforts us in all our affliction.',
    },
  ],
  
  // Medium-Heavy
  envy: [
    {
      reference: 'Proverbs 14:30',
      text: 'A tranquil heart gives life to the flesh, but envy makes the bones rot.',
    },
    {
      reference: '1 Corinthians 13:4',
      text: 'Love is patient and kind; love does not envy or boast; it is not arrogant.',
    },
    {
      reference: 'Galatians 5:26',
      text: 'Let us not become conceited, provoking one another, envying one another.',
    },
  ],
  resentment: [
    {
      reference: 'Ephesians 4:31-32',
      text: 'Let all bitterness and wrath and anger and clamor and slander be put away from you, along with all malice. Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you.',
    },
    {
      reference: 'Colossians 3:13',
      text: 'Bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive.',
    },
  ],
  guilt: [
    {
      reference: '1 John 1:9',
      text: 'If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness.',
    },
    {
      reference: 'Psalm 103:12',
      text: 'As far as the east is from the west, so far does he remove our transgressions from us.',
    },
    {
      reference: 'Isaiah 1:18',
      text: 'Come now, let us reason together, says the Lord: though your sins are like scarlet, they shall be as white as snow; though they are red like crimson, they shall become like wool.',
    },
  ],
  
  // Heavy
  shame: [
    {
      reference: 'Romans 8:1',
      text: 'There is therefore now no condemnation for those who are in Christ Jesus.',
    },
    {
      reference: 'Psalm 139:14',
      text: 'I praise you, for I am fearfully and wonderfully made. Wonderful are your works; my soul knows it very well.',
    },
    {
      reference: 'Isaiah 54:4',
      text: 'Fear not, for you will not be ashamed; be not confounded, for you will not be disgraced; for you will forget the shame of your youth.',
    },
  ],
  anger: [
    {
      reference: 'Ephesians 4:26-27',
      text: 'Be angry and do not sin; do not let the sun go down on your anger, and give no opportunity to the devil.',
    },
    {
      reference: 'James 1:19-20',
      text: 'Know this, my beloved brothers: let every person be quick to hear, slow to speak, slow to anger; for the anger of man does not produce the righteousness of God.',
    },
    {
      reference: 'Proverbs 15:1',
      text: 'A soft answer turns away wrath, but a harsh word stirs up anger.',
    },
  ],
  betrayal: [
    {
      reference: 'Psalm 55:12-14',
      text: 'For it is not an enemy who taunts me—then I could bear it; it is not an adversary who deals insolently with me—then I could hide from him. But it is you, a man, my equal, my companion, my familiar friend.',
    },
    {
      reference: 'Proverbs 20:6',
      text: 'Many a man proclaims his own steadfast love, but a faithful man who can find?',
    },
    {
      reference: 'Jeremiah 17:9',
      text: 'The heart is deceitful above all things, and desperately sick; who can understand it?',
    },
  ],
  
  // Very Heavy
  grief: [
    {
      reference: 'Matthew 5:4',
      text: 'Blessed are those who mourn, for they will be comforted.',
    },
    {
      reference: 'Psalm 34:18',
      text: 'The Lord is near to the brokenhearted and saves the crushed in spirit.',
    },
    {
      reference: 'Revelation 21:4',
      text: 'He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away.',
    },
  ],
  despair: [
    {
      reference: 'Psalm 42:11',
      text: 'Why are you cast down, O my soul, and why are you in turmoil within me? Hope in God; for I shall again praise him, my salvation and my God.',
    },
    {
      reference: 'Lamentations 3:22-23',
      text: 'The steadfast love of the Lord never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness.',
    },
    {
      reference: '2 Corinthians 4:8-9',
      text: 'We are afflicted in every way, but not crushed; perplexed, but not driven to despair; persecuted, but not forsaken; struck down, but not destroyed.',
    },
  ],
};

export function getRandomBibleVerse(emotion: Emotion): BibleVerse {
  const verses = BIBLE_VERSES_BY_EMOTION[emotion];
  return verses[Math.floor(Math.random() * verses.length)];
}
