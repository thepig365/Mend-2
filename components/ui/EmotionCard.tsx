'use client';

import { Emotion } from '@/types';
import { EMOTION_CONFIG } from '@/lib/emotions/config';

interface EmotionCardProps {
  emotion: Emotion;
  onClick?: () => void;
  selected?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function EmotionCard({ 
  emotion, 
  onClick, 
  selected = false,
  size = 'md' 
}: EmotionCardProps) {
  const config = EMOTION_CONFIG[emotion];
  if (!config) return null;

  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-40 h-40',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <button
      onClick={onClick}
      className={`
        ${sizeClasses[size]}
        rounded-2xl
        flex flex-col items-center justify-center gap-2
        transition-all duration-300
        border-2
        ${selected 
          ? 'border-tiffany-blue shadow-lg scale-105' 
          : 'border-transparent hover:border-gray-200'
        }
        bg-gray-800
        hover:shadow-xl hover:scale-105 hover:-translate-y-1
        active:scale-98
        cursor-pointer
        group
        animate-scale-in
      `}
      style={{
        backgroundColor: selected ? `${config.color}30` : '#1f2937',
      }}
    >
      <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
        {config.emoji}
      </span>
      <span className={`font-semibold ${textSizes[size]} text-white`}>
        {config.label}
      </span>
    </button>
  );
}

