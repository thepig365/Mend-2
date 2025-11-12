'use client';

import { Reflection } from '@/types';
import { getEmotionConfig } from '@/lib/emotions/config';
import { format } from 'date-fns';
import { useState } from 'react';
import html2canvas from 'html2canvas';

interface ReflectionDetailProps {
  reflection: Reflection;
}

export default function ReflectionDetail({ reflection }: ReflectionDetailProps) {
  const config = getEmotionConfig(reflection.emotion as any);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const element = document.getElementById('reflection-card');
      if (!element) return;

      const canvas = await html2canvas(element, {
        backgroundColor: null,
        scale: window.devicePixelRatio > 1 ? 2 : 1,
        useCORS: true,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      const date = format(new Date(reflection.created_at), 'yyyy-MM-dd');
      link.download = `mend-reflection-${date}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Sorry, could not generate the image. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div
        id="reflection-card"
        className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm"
        style={{
          background: `linear-gradient(180deg, #ffffff, #f9fafb)`,
        }}
      >
        <div className="flex items-center gap-4 mb-6">
          <span className="text-5xl">{config.emoji}</span>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{config.label}</h1>
            <p className="text-gray-600">
              {format(new Date(reflection.created_at), 'EEEE, MMMM d, yyyy')}
            </p>
          </div>
        </div>

        {reflection.user_input && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-sm font-semibold text-gray-700 mb-2">
              Your Reflection
            </div>
            <p className="text-gray-800">{reflection.user_input}</p>
          </div>
        )}

        <div className="prose max-w-none mb-6">
          <div className="text-gray-700 whitespace-pre-line leading-relaxed text-lg">
            {reflection.ai_summary}
          </div>
        </div>

        <div className="pt-6 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Mend</span>
            <span>•</span>
            <span>{config.reflectionType}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="px-6 py-3 bg-brand text-white rounded-lg font-semibold hover:bg-brand-light transition-colors disabled:opacity-50"
        >
          {downloading ? 'Downloading...' : 'Download Reflection'}
        </button>
      </div>
    </div>
  );
}

