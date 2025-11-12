'use client';

import { useState } from 'react';
import { EMOTIONS, EMOTION_CONFIG } from '@/lib/emotions/config';
import { Emotion } from '@/types';
import { useRouter } from 'next/navigation';

interface MoodTrackerProps {
  testMode?: boolean;
}

export default function MoodTracker({ testMode = false }: MoodTrackerProps) {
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
      if (testMode) {
        // Test mode: Store locally in browser
        const testEntry = {
          id: 'test-' + Date.now(),
          emotion: selectedEmotion,
          intensity,
          notes: notes || null,
          created_at: new Date().toISOString(),
        };
        
        // Store in localStorage for demo
        const existing = JSON.parse(localStorage.getItem('testMoodEntries') || '[]');
        existing.push(testEntry);
        localStorage.setItem('testMoodEntries', JSON.stringify(existing));
        
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setSelectedEmotion(null);
          setIntensity(5);
          setNotes('');
        }, 2000);
        return;
      }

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
        const data = await response.json();
        throw new Error(data.error || 'Failed to save mood entry');
      }

      setSuccess(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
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
                      ? 'border-tiffany-blue bg-tiffany-blue/10 scale-105'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{config.emoji}</div>
                  <div className="text-xs font-medium text-gray-700">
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Intensity: {intensity}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Mild</span>
                <span>Moderate</span>
                <span>Intense</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What's contributing to this feeling?"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tiffany-blue focus:border-transparent min-h-[100px]"
                rows={4}
              />
            </div>
          </>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
            {testMode 
              ? 'Mood entry tracked! (Test mode - stored locally)' 
              : 'Mood entry saved successfully!'}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !selectedEmotion}
          className="w-full py-3 bg-tiffany-blue text-white rounded-lg font-semibold hover:bg-tiffany-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Saving...' : testMode ? 'Track Mood (Test)' : 'Save Mood Entry'}
        </button>
      </form>
    </div>
  );
}

