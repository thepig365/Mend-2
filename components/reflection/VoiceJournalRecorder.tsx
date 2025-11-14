import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Emotion, VoiceEmotionHints } from '@/types';

interface VoiceJournalRecorderProps {
  onTranscript: (payload: { transcript: string; analysis?: VoiceEmotionHints }) => void;
  canRecord: boolean;
}

const MAX_RECORDING_SECONDS = 600; // 10 minutes cap

const EMOTION_MAP: Record<string, Emotion | null> = {
  disappointment: 'disappointment',
  regret: 'regret',
  anxiety: 'anxiety',
  fear: 'fear',
  loneliness: 'loneliness',
  sadness: 'sadness',
  envy: 'envy',
  resentment: 'resentment',
  guilt: 'guilt',
  shame: 'shame',
  anger: 'anger',
  betrayal: 'betrayal',
  grief: 'grief',
  despair: 'despair',
};

export default function VoiceJournalRecorder({ onTranscript, canRecord }: VoiceJournalRecorderProps) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  const [isRecording, setIsRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (canRecord) {
      setError(null);
    }
  }, [canRecord]);

  const resetRecording = () => {
    setIsRecording(false);
    setElapsed(0);
    chunksRef.current = [];
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const normaliseEmotion = useCallback((value?: string | null): Emotion | null => {
    if (!value) return null;
    const key = value.toLowerCase().trim();
    return EMOTION_MAP[key] ?? null;
  }, []);

  const parseAnalysis = useCallback((data: any): VoiceEmotionHints | undefined => {
    if (!data) return undefined;
    try {
      const primary = normaliseEmotion(data.primaryEmotion || data.primary_emotion);
      const intensityRaw = Number(data.intensity ?? data.intensity_score ?? 0);
      const intensity = Number.isFinite(intensityRaw) ? Math.max(0, Math.min(1, intensityRaw)) : 0;
      const vocalCues = Array.isArray(data.vocalCues || data.vocal_cues)
        ? (data.vocalCues || data.vocal_cues).map((cue: string) => cue.toString())
        : [];
      const summary = (data.summary || data.analysis_summary || '').toString().slice(0, 240);
      if (!primary && vocalCues.length === 0 && !summary) {
        return undefined;
      }
      return {
        primaryEmotion: primary,
        intensity,
        vocalCues,
        summary,
      };
    } catch (err) {
      console.warn('Unable to parse voice emotion analysis:', err);
      return undefined;
    }
  }, [normaliseEmotion]);

  const handleStop = useCallback(async () => {
    const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
    resetRecording();

    if (audioBlob.size === 0) {
      setError('No audio captured. Please try recording again.');
      return;
    }

    try {
      setIsTranscribing(true);
      setError(null);
      const formData = new FormData();
      formData.append('audio', audioBlob, 'journal.webm');

      const response = await fetch('/api/voice/journal', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });

      const contentType = response.headers.get('content-type') || '';
      let payload: any = null;

      if (contentType.includes('application/json')) {
        payload = await response.json();
      } else {
        const text = await response.text();
        throw new Error(text || 'Unexpected response from transcription service.');
      }

      if (!response.ok) {
        throw new Error(payload?.error || 'Unable to transcribe audio. Please try again.');
      }

      if (payload?.transcript) {
        onTranscript({
          transcript: payload.transcript,
          analysis: parseAnalysis(payload.analysis),
        });
      } else {
        throw new Error('No transcript received from server.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during transcription.');
    } finally {
      setIsTranscribing(false);
    }
  }, [onTranscript, parseAnalysis]);

  const toggleRecording = async () => {
    if (!canRecord) {
      setError('Please sign in to record voice reflections.');
      router.push('/login');
      return;
    }

    if (isTranscribing) return;

    if (!isRecording) {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          setError('Your browser does not support voice recording. Please update or use a different browser.');
          return;
        }
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        chunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            chunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          stream.getTracks().forEach((track) => track.stop());
          handleStop();
        };

        mediaRecorder.start();
        setIsRecording(true);
        setElapsed(0);
        timerRef.current = setInterval(() => {
          setElapsed((prev) => {
            if (prev + 1 >= MAX_RECORDING_SECONDS) {
              mediaRecorder.stop();
              return prev + 1;
            }
            return prev + 1;
          });
        }, 1000);
      } catch (err: any) {
        setError('Microphone access was denied. Please allow access and try again.');
      }
    } else if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  };

  const minutes = Math.floor(elapsed / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (elapsed % 60).toString().padStart(2, '0');

  return (
    <div className="bg-gray-900/80 border border-gray-700 rounded-2xl px-6 py-5 shadow-inner flex flex-col gap-4 text-center">
      <div>
        <h3 className="text-base font-semibold text-white">Speak to Mend</h3>
        <p className="text-sm text-gray-400 mt-1">
          Record your feelings and let Mend listen with compassion. Your words will be transcribed for you.
        </p>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={toggleRecording}
          disabled={isTranscribing || !canRecord}
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${
            isRecording
              ? 'bg-red-600 text-white hover:bg-red-500'
              : 'bg-tiffany-blue text-white hover:bg-tiffany-dark'
          } ${isTranscribing || !canRecord ? 'opacity-60 cursor-not-allowed' : ''}`}
          title={!canRecord ? 'Available when you sign in or create an account.' : undefined}
        >
          {isRecording ? 'Stop Recording' : canRecord ? 'Start Recording' : 'Sign In to Record'}
        </button>
        <span className="text-sm text-gray-300 font-mono">
          {isRecording ? `${minutes}:${seconds}` : '00:00'}
        </span>
      </div>

      {isTranscribing && (
        <div className="text-sm text-tiffany-blue animate-pulse">Transcribing your voice with care…</div>
      )}

      {error && (
        <div className="text-sm text-red-300">
          {error}{' '}
          {!canRecord && (
            <Link href="/login" className="underline hover:text-tiffany-blue">
              Sign in
            </Link>
          )}
        </div>
      )}

      {!isRecording && !isTranscribing && elapsed > 0 && (
        <div className="text-xs text-gray-500">
          Recording finished. Processing your journal moment…
        </div>
      )}

      <p className="text-xs text-gray-500">
        Tip: recordings are limited to 10 minutes. Your audio is used only to create your reflection and is not stored permanently, but your transcript will be saved in your journal history.
      </p>
    </div>
  );
}
