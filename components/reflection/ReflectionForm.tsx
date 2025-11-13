'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { EMOTIONS, EMOTION_CONFIG, mapEmotionFromInput } from '@/lib/emotions/config';
import { Emotion, VoiceEmotionHints } from '@/types';
import ContentCard from './ContentCard';
import EnhancedReflection from './EnhancedReflection';
import VoiceJournalRecorder from './VoiceJournalRecorder';
import { createClient } from '@/lib/supabase/client';

interface ReflectionFormProps {
  isAuthenticated?: boolean;
}

const VOCAL_CUE_LABELS: Record<string, string> = {
  trembling_voice: 'Trembling voice',
  sobbing: 'Sobbing',
  crying: 'Crying',
  tearful: 'Tearful pauses',
  quiet: 'Quiet, hesitant',
  raised_voice: 'Raised voice',
  yelling: 'Yelling or shouting',
  bitterness: 'Bitter edge',
  despair_wail: 'Despairing wail',
  howl: 'Howling grief',
  shaky_breath: 'Shaky breathing',
  whispered: 'Shaken whisper',
};

export default function ReflectionForm({ isAuthenticated = false }: ReflectionFormProps) {
  const [userInput, setUserInput] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null);
  const [christianMode, setChristianMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reflection, setReflection] = useState<any>(null);
  const [content, setContent] = useState<any>(null);
  const [voiceInsights, setVoiceInsights] = useState<VoiceEmotionHints | null>(null);
  const [canRecord, setCanRecord] = useState<boolean>(isAuthenticated);
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setCanRecord(true);
      }
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setCanRecord(!!session);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  const handleTranscript = (payload: { transcript: string; analysis?: VoiceEmotionHints }) => {
    const transcript = payload.transcript?.trim();
    if (!transcript) return;

    setUserInput((prev) => {
      if (!prev) return transcript;
      return `${prev.trim()}\n\n${transcript}`;
    });

    if (payload.analysis) {
      setVoiceInsights(payload.analysis);
      if (payload.analysis.primaryEmotion && EMOTIONS.includes(payload.analysis.primaryEmotion)) {
        setSelectedEmotion(payload.analysis.primaryEmotion);
      }
    }

    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted', { userInput, selectedEmotion, christianMode });
    setLoading(true);
    setError(null);

    try {
      const emotion = selectedEmotion || mapEmotionFromInput(userInput);

      // Use unified endpoint that handles both authenticated and unauthenticated users
      const apiEndpoint = '/api/reflections/create';
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userInput: userInput || null,
          emotion,
          christianMode,
          emotionHints: voiceInsights,
        }),
      });

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Non-JSON response:', text.substring(0, 500));
        
        // Try to extract error message from HTML if possible
        const errorMatch = text.match(/<title[^>]*>([^<]+)<\/title>/i) || 
                          text.match(/<h1[^>]*>([^<]+)<\/h1>/i) ||
                          text.match(/Error:?\s*([^<\n]+)/i);
        const errorMsg = errorMatch ? errorMatch[1] : 'Server returned an invalid response';
        
        throw new Error(`${errorMsg}. Please check your browser console for details.`);
      }

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const errorMessage = data.error || `Server error (${response.status})`;
        console.error('API Error:', { status: response.status, data });
        
        // If unauthorized, suggest login
        if (response.status === 401) {
          throw new Error('Please sign in to save your reflections. Your reflection will be saved once you log in.');
        }
        
        throw new Error(errorMessage);
      }

      const data = await response.json();
      if (!data.reflection) {
        throw new Error('Invalid response from server');
      }
      setReflection(data.reflection);
      setUserInput('');
      setSelectedEmotion(null);
      setVoiceInsights(null);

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
    <div className="w-full max-w-3xl mx-auto space-y-6">
      <VoiceJournalRecorder onTranscript={handleTranscript} canRecord={canRecord} />

      {voiceInsights && (
        <div className="bg-gray-900/70 border border-gray-700 rounded-2xl p-5 text-left">
          <h4 className="text-sm font-semibold text-tiffany-light uppercase tracking-wider mb-2">
            What Mend Heard in Your Voice
          </h4>
          <p className="text-sm text-gray-300 mb-3">{voiceInsights.summary || 'Your tone carried important emotional cues.'}</p>
          <div className="flex flex-wrap gap-2">
            {voiceInsights.primaryEmotion && (
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tiffany-blue/10 border border-tiffany-blue/40 text-sm text-tiffany-light">
                Primary emotion sensed: <strong>{EMOTION_CONFIG[voiceInsights.primaryEmotion].label}</strong>
              </span>
            )}
            {voiceInsights.vocalCues.map((cue) => (
              <span
                key={cue}
                className="inline-flex items-center px-2.5 py-1 rounded-full bg-gray-800 text-xs text-gray-200 border border-gray-700"
              >
                {VOCAL_CUE_LABELS[cue] || cue}
              </span>
            ))}
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-gray-800 text-xs text-gray-400 border border-gray-700">
              Intensity {Math.round((voiceInsights.intensity || 0) * 100)}%
            </span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl p-8 border border-gray-700 shadow-xl">
        <div className="space-y-6">
          <div>
            <label className="block text-lg font-semibold text-white mb-3 text-center md:text-left">
              Journaling my emotions to build my spiritual muscles
            </label>
            <div className="relative">
              <textarea
                value={userInput}
                onChange={(e) => {
                  const text = e.target.value;
                  const words = text.trim().split(/\s+/).filter(word => word.length > 0);
                  if (words.length <= 300) {
                    setUserInput(text);
                  }
                }}
                placeholder="Share what’s on your heart today… (up to 300 words)"
                style={{
                  backgroundColor: '#F5F1EB',
                  color: '#2C2416',
                  borderColor: '#D4C4B0',
                }}
                className="w-full px-6 py-6 border-2 rounded-xl focus:ring-2 focus:ring-tiffany-blue focus:border-tiffany-blue transition-all duration-300 min-h-[400px] resize-y font-serif leading-relaxed placeholder:text-gray-600 shadow-inner text-base"
                rows={20}
              />
              <div className="absolute bottom-4 right-4 text-sm text-gray-600 bg-[#F5F1EB]/90 px-3 py-1.5 rounded-md border border-[#D4C4B0] shadow-sm">
                {userInput.trim().split(/\s+/).filter(word => word.length > 0).length} / 300 words
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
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
                    onClick={() => {
                      setSelectedEmotion(isSelected ? null : emotion);
                    }}
                    className={`p-4 rounded-lg border-2 transition-all bg-gray-800 cursor-pointer ${
                      isSelected
                        ? 'border-tiffany-blue bg-tiffany-blue/20'
                        : 'border-gray-600 hover:border-gray-500'
                    }`}
                  >
                    <div className="text-3xl mb-2 pointer-events-none">{config.emoji}</div>
                    <div className="text-xs font-medium text-white pointer-events-none">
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
            <label htmlFor="christianMode" className="text-sm text-gray-300">
              Include Scripture and prayer guidance
            </label>
          </div>

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-center">
              {error}
            </div>
          )}

          <div className="flex flex-col items-center gap-2 pt-2">
            <button
              type="submit"
              disabled={loading || (!userInput.trim() && !selectedEmotion)}
              onClick={(e) => {
                if (!userInput.trim() && !selectedEmotion) {
                  e.preventDefault();
                  setError('Please enter some text in the journaling area or select an emotion to generate a reflection.');
                  return;
                }
              }}
              className="min-w-[220px] px-10 py-3 bg-tiffany-blue text-white rounded-full font-semibold tracking-wide hover:bg-tiffany-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-tiffany-blue/30"
            >
              {loading ? 'Generating reflection...' : 'Generate Reflection'}
            </button>
            {!userInput.trim() && !selectedEmotion && (
              <p className="text-sm text-gray-400 text-center">
                Enter text above or select an emotion to enable
              </p>
            )}
          </div>
        </div>
      </form>

      {reflection && (
        <div className="space-y-6">
          <EnhancedReflection 
            reflection={reflection} 
            christianMode={christianMode}
          />
          
          {content && <ContentCard content={content} />}

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => router.push('/dashboard/library')}
              className="px-4 py-2 bg-tiffany-blue text-white rounded-lg font-medium hover:bg-tiffany-dark transition-colors"
            >
              View in Library
            </button>
            <button
              onClick={() => {
                setReflection(null);
                setContent(null);
                setUserInput('');
                setSelectedEmotion(null);
                setVoiceInsights(null);
              }}
              className="px-4 py-2 border border-gray-600 rounded-lg font-medium hover:bg-gray-800 transition-colors text-gray-300 hover:text-white"
            >
              New Reflection
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

