'use client';

import { useState } from 'react';
import { EMOTIONS, EMOTION_CONFIG } from '@/lib/emotions/config';
import { Emotion } from '@/types';
import { useRouter } from 'next/navigation';

interface MoodEntryRecord {
  id: string;
  emotion: Emotion;
  intensity: number;
  notes: string | null;
  created_at: string;
}

interface MoodTrackerProps {
  onEntrySaved?: (entry: MoodEntryRecord) => void;
}

export default function MoodTracker({
  onEntrySaved,
}: MoodTrackerProps) {
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null);
  const [intensity, setIntensity] = useState(5);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmotion) {
      setError('Please select an emotion');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/mood/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emotion: selectedEmotion,
          intensity,
          notes: notes || null,
        }),
      });

      if (!response.ok) {
        let errorMessage = 'Failed to save mood entry';
        try {
          const data = await response.json();
          errorMessage = data.error || errorMessage;
        } catch {
          // ignore parse errors
        }

        if (response.status === 401) {
          errorMessage = 'Please sign in to save your mood entries.';
        }

        throw new Error(errorMessage);
      }

      const data = await response.json();
      const moodEntry = data?.moodEntry || data;

      if (moodEntry) {
        const normalizedEntry: MoodEntryRecord = {
          id: moodEntry.id,
          emotion: moodEntry.emotion,
          intensity: moodEntry.intensity,
          notes: moodEntry.notes ?? null,
          created_at: moodEntry.created_at || moodEntry.createdAt || new Date().toISOString(),
        };
        onEntrySaved?.(normalizedEntry);
      }

      setSuccess(true);
      setSelectedEmotion(null);
      setIntensity(5);
      setNotes('');
      setTimeout(() => setSuccess(false), 2000);
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modern-card p-8 md:p-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            How are you feeling right now?
          </label>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {EMOTIONS.map((emotion) => {
              const config = EMOTION_CONFIG[emotion];
              const isSelected = selectedEmotion === emotion;
              return (
                <button
                  key={emotion}
                  type="button"
                  onClick={() => setSelectedEmotion(emotion)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-tiffany-blue/80 bg-tiffany-blue/10 scale-105 shadow-lg shadow-tiffany-blue/30'
                      : 'border-gray-700 hover:border-gray-600 bg-gray-900/80'
                  }`}
                >
                  <div className="text-3xl mb-2">{config.emoji}</div>
                  <div className="text-xs font-medium text-gray-100 tracking-wide">
                    {config.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {selectedEmotion && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Intensity: {intensity}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-full accent-tiffany-blue"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1 uppercase tracking-wide">
                <span className="text-gray-400">Mild</span>
                <span className="text-gray-500">Moderate</span>
                <span className="text-gray-400">Intense</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Notes (optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What's contributing to this feeling?"
                className="w-full px-4 py-3 border border-gray-700 rounded-lg bg-gray-900/80 text-gray-100 placeholder:text-gray-500 focus:ring-2 focus:ring-tiffany-blue focus:border-transparent min-h-[120px]"
                rows={4}
              />
            </div>
          </>
        )}

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-900/40 border border-green-700 text-green-200 px-4 py-3 rounded-lg">
            Mood entry saved successfully!
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !selectedEmotion}
          className="w-full py-3 bg-tiffany-blue text-white rounded-lg font-semibold hover:bg-tiffany-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-tiffany-blue/30"
        >
          {loading ? 'Saving...' : 'Save Mood Entry'}
        </button>
      </form>
    </div>
  );
}

