'use client';

import { useMemo, useState } from 'react';
import MoodTracker from './MoodTracker';
import MoodHistory from './MoodHistory';
import { Emotion } from '@/types';
import { EMOTION_CONFIG } from '@/lib/emotions/config';

type MoodEntryRecord = {
  id: string;
  emotion: Emotion;
  intensity: number;
  notes: string | null;
  created_at: string;
};

interface MoodDashboardViewProps {
  initialEntries: MoodEntryRecord[];
}

function sortEntries(entries: MoodEntryRecord[]) {
  return [...entries].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

const NO_ENTRIES_MESSAGE =
  'Start your daily check-ins to see your emotional journey come to life here.';

export default function MoodDashboardView({ initialEntries }: MoodDashboardViewProps) {
  const [entries, setEntries] = useState<MoodEntryRecord[]>(() => sortEntries(initialEntries));

  const handleEntrySaved = (entry: MoodEntryRecord) => {
    setEntries((prev) => {
      const filtered = prev.filter((existing) => existing.id !== entry.id);
      return sortEntries([entry, ...filtered]);
    });
  };

  const subtitle = useMemo(() => {
    if (entries.length === 0) {
      return NO_ENTRIES_MESSAGE;
    }
    const latest = entries[0];
    const config = EMOTION_CONFIG[latest.emotion];
    const emotionLabel = config ? config.label.toLowerCase() : latest.emotion;
    return `Your most recent check-in was logged as ${emotionLabel} with an intensity of ${latest.intensity}/10.`;
  }, [entries]);

  return (
    <div className="bg-black min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mood Tracking
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl">
            {subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <MoodTracker onEntrySaved={handleEntrySaved} />
          <MoodHistory moodEntries={entries as any} />
        </div>
      </div>
    </div>
  );
}

