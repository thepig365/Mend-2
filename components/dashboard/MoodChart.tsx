'use client';

import { MoodEntry } from '@/types';
import { getEmotionConfig } from '@/lib/emotions/config';
import { format } from 'date-fns';

interface MoodChartProps {
  moodEntries: MoodEntry[];
}

export default function MoodChart({ moodEntries }: MoodChartProps) {
  if (moodEntries.length === 0) {
    return (
      <div className="modern-card p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Mood Trends</h2>
        <p className="text-gray-600">No mood entries yet. Start tracking your mood!</p>
      </div>
    );
  }

  // Group by emotion and calculate average intensity
  const emotionCounts: Record<string, { count: number; totalIntensity: number }> = {};
  
  moodEntries.forEach((entry) => {
    if (!emotionCounts[entry.emotion]) {
      emotionCounts[entry.emotion] = { count: 0, totalIntensity: 0 };
    }
    emotionCounts[entry.emotion].count++;
    emotionCounts[entry.emotion].totalIntensity += entry.intensity;
  });

  const emotionData = Object.entries(emotionCounts).map(([emotion, data]) => ({
    emotion,
    count: data.count,
    avgIntensity: data.totalIntensity / data.count,
  }));

  emotionData.sort((a, b) => b.count - a.count);

  return (
    <div className="modern-card p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Mood Trends (Last 7 Days)</h2>
      <div className="space-y-5">
        {emotionData.slice(0, 5).map(({ emotion, count, avgIntensity }) => {
          const config = getEmotionConfig(emotion as any);
          return (
            <div key={emotion} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                <span className="text-2xl">{config.emoji}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-gray-900">{config.label}</span>
                  <span className="text-sm font-medium text-gray-600">{count} entries</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${(avgIntensity / 10) * 100}%`,
                      background: `linear-gradient(90deg, ${config.color}, ${config.color}dd)`,
                    }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-2 font-medium">
                  Avg intensity: {avgIntensity.toFixed(1)}/10
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

