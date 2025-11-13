'use client';

import { Emotion } from '@/types';
import { getEmotionConfig } from '@/lib/emotions/config';
import { format } from 'date-fns';

type MoodEntryRecord = {
  id: string;
  emotion: Emotion;
  intensity: number;
  notes: string | null;
  created_at: string;
};

interface MoodHistoryProps {
  moodEntries: MoodEntryRecord[];
}

export default function MoodHistory({ moodEntries }: MoodHistoryProps) {
  if (moodEntries.length === 0) {
    return (
      <div className="modern-card p-8 md:p-10">
        <h2 className="text-2xl font-bold text-white mb-4">Mood History</h2>
        <p className="text-gray-400">No mood entries yet. Start tracking your mood!</p>
      </div>
    );
  }

  return (
    <div className="modern-card p-8 md:p-10">
      <h2 className="text-2xl font-bold text-white mb-4">Recent Mood Entries</h2>
      <div className="space-y-4">
        {moodEntries.slice(0, 10).map((entry) => {
          const config = getEmotionConfig(entry.emotion as any);
          return (
            <div
              key={entry.id}
              className="flex items-center gap-4 p-4 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors bg-gray-900/70"
            >
              <span className="text-2xl">{config.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-white text-base tracking-wide">{config.label}</span>
                  <span className="text-sm text-gray-400">
                    {format(new Date(entry.created_at), 'MMM d, h:mm a')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-800 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${(entry.intensity / 10) * 100}%`,
                        backgroundColor: config.color,
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 w-12 text-right tracking-wide">
                    {entry.intensity}/10
                  </span>
                </div>
                {entry.notes && (
                  <p className="text-sm text-gray-300 mt-3 leading-relaxed line-clamp-3">{entry.notes}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

