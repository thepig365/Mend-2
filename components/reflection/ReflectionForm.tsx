'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { EMOTIONS, EMOTION_CONFIG, mapEmotionFromInput } from '@/lib/emotions/config';
import { Emotion } from '@/types';
import ContentCard from './ContentCard';
import EnhancedReflection from './EnhancedReflection';

interface ReflectionFormProps {
  testMode?: boolean;
}

export default function ReflectionForm({ testMode = false }: ReflectionFormProps) {
  const [userInput, setUserInput] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null);
  const [christianMode, setChristianMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reflection, setReflection] = useState<any>(null);
  const [content, setContent] = useState<any>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const emotion = selectedEmotion || mapEmotionFromInput(userInput);

      const apiEndpoint = testMode ? '/api/reflections/test' : '/api/reflections/create';
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userInput: userInput || null,
          emotion,
          christianMode,
        }),
      });

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Non-JSON response:', text.substring(0, 200));
        throw new Error('Server returned an invalid response. Please try again.');
      }

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const errorMessage = data.error || `Server error (${response.status})`;
        console.error('API Error:', { status: response.status, data });
        throw new Error(errorMessage);
      }

      const data = await response.json();
      if (!data.reflection) {
        throw new Error('Invalid response from server');
      }
      setReflection(data.reflection);

      // Fetch content (non-blocking, don't fail if this fails)
      try {
        const contentResponse = await fetch(
          `/api/content?emotion=${emotion}&type=scripture`
        );
        if (contentResponse.ok) {
          const contentType = contentResponse.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            const contentData = await contentResponse.json();
            setContent(contentData.content);
          }
        }
      } catch (contentError) {
        // Silently fail - content is optional
        console.warn('Could not fetch additional content:', contentError);
      }
    } catch (err: any) {
      console.error('Reflection generation error:', err);
      setError(err.message || 'An error occurred. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How are you feeling?
            </label>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Describe your emotions, thoughts, or what's on your mind..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tiffany-blue focus:border-transparent min-h-[120px]"
              rows={4}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Or select an emotion:
            </label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {EMOTIONS.map((emotion) => {
                const config = EMOTION_CONFIG[emotion];
                const isSelected = selectedEmotion === emotion;
                return (
                  <button
                    key={emotion}
                    type="button"
                    onClick={() => setSelectedEmotion(isSelected ? null : emotion)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'border-tiffany-blue bg-tiffany-blue/10'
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

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="christianMode"
              checked={christianMode}
              onChange={(e) => setChristianMode(e.target.checked)}
              className="w-4 h-4 text-tiffany-blue border-gray-300 rounded focus:ring-tiffany-blue"
            />
            <label htmlFor="christianMode" className="text-sm text-gray-700">
              Include Scripture and prayer guidance
            </label>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || (!userInput && !selectedEmotion)}
            className="w-full py-3 bg-tiffany-blue text-white rounded-lg font-semibold hover:bg-tiffany-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Generating reflection...' : 'Generate Reflection'}
          </button>
        </div>
      </form>

      {reflection && (
        <div className="space-y-6">
          <EnhancedReflection 
            reflection={reflection} 
            christianMode={christianMode}
          />
          
          {content && <ContentCard content={content} />}

          <div className="flex gap-4">
            {!testMode && (
              <button
                onClick={() => router.push('/dashboard/library')}
                className="px-4 py-2 bg-tiffany-blue text-white rounded-lg font-medium hover:bg-tiffany-dark transition-colors"
              >
                View in Library
              </button>
            )}
            <button
              onClick={() => {
                setReflection(null);
                setContent(null);
                setUserInput('');
                setSelectedEmotion(null);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              New Reflection
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

