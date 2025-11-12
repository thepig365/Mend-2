'use client';

import { MoodEntry } from '@/types';
import { getEmotionConfig } from '@/lib/emotions/config';
import { format } from 'date-fns';

interface MoodHistoryProps {
  moodEntries: MoodEntry[];
}

export default function MoodHistory({ moodEntries }: MoodHistoryProps) {
  if (moodEntries.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Mood History</h2>
        <p className="text-gray-600">No mood entries yet. Start tracking your mood!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Mood Entries</h2>
      <div className="space-y-3">
        {moodEntries.slice(0, 10).map((entry) => {
          const config = getEmotionConfig(entry.emotion as any);
          return (
            <div
              key={entry.id}
              className="flex items-center gap-4 p-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <span className="text-2xl">{config.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">{config.label}</span>
                  <span className="text-sm text-gray-500">
                    {format(new Date(entry.created_at), 'MMM d, h:mm a')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${(entry.intensity / 10) * 100}%`,
                        backgroundColor: config.color,
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-12 text-right">
                    {entry.intensity}/10
                  </span>
                </div>
                {entry.notes && (
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{entry.notes}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

