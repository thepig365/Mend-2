'use client';

import { useState, useMemo } from 'react';
import { Reflection } from '@/types';
import { getEmotionConfig } from '@/lib/emotions/config';
import { format } from 'date-fns';
import { EMOTIONS } from '@/lib/emotions/config';
import Link from 'next/link';

interface ReflectionLibraryProps {
  reflections: Reflection[];
}

export default function ReflectionLibrary({ reflections }: ReflectionLibraryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredReflections = useMemo(() => {
    let filtered = reflections;

    if (searchQuery) {
      filtered = filtered.filter(
        (r) =>
          r.ai_summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (r.user_input && r.user_input.toLowerCase().includes(searchQuery.toLowerCase())) ||
          r.emotion.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedEmotion) {
      filtered = filtered.filter((r) => r.emotion === selectedEmotion);
    }

    return filtered;
  }, [reflections, searchQuery, selectedEmotion]);

  if (reflections.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 border border-gray-200 shadow-sm text-center">
        <p className="text-gray-600 mb-4">No reflections yet.</p>
        <Link
          href="/dashboard/reflect"
          className="inline-block px-6 py-3 bg-brand text-white rounded-full font-semibold hover:bg-brand-light transition-colors"
        >
          Create Your First Reflection
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reflections..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent"
          />
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg border ${
                viewMode === 'grid'
                  ? 'bg-brand text-white border-brand'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-lg border ${
                viewMode === 'list'
                  ? 'bg-brand text-white border-brand'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              List
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedEmotion(null)}
            className={`px-3 py-1 rounded-full text-sm border ${
              selectedEmotion === null
                ? 'bg-brand text-white border-brand'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
          >
            All
          </button>
          {EMOTIONS.map((emotion) => {
            const config = getEmotionConfig(emotion);
            return (
              <button
                key={emotion}
                onClick={() =>
                  setSelectedEmotion(selectedEmotion === emotion ? null : emotion)
                }
                className={`px-3 py-1 rounded-full text-sm border flex items-center gap-1 ${
                  selectedEmotion === emotion
                    ? 'bg-brand text-white border-brand'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span>{config.emoji}</span>
                <span>{config.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredReflections.length === 0 ? (
        <div className="bg-white rounded-xl p-12 border border-gray-200 shadow-sm text-center">
          <p className="text-gray-600">No reflections match your filters.</p>
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {filteredReflections.map((reflection) => {
            const config = getEmotionConfig(reflection.emotion as any);
            return (
              <Link
                key={reflection.id}
                href={`/dashboard/library/${reflection.id}`}
                className={`bg-white rounded-xl border border-gray-200 shadow-sm hover:border-brand transition-colors ${
                  viewMode === 'list' ? 'p-6 flex items-start gap-4' : 'p-6'
                }`}
              >
                <div className={viewMode === 'list' ? 'flex-1' : ''}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{config.emoji}</span>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {config.label}
                      </div>
                      <div className="text-sm text-gray-500">
                        {format(new Date(reflection.created_at), 'MMM d, yyyy')}
                      </div>
                    </div>
                  </div>
                  <p
                    className={`text-gray-600 ${
                      viewMode === 'list' ? '' : 'line-clamp-3'
                    }`}
                  >
                    {reflection.ai_summary}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

