import Link from 'next/link';
import { Reflection } from '@/types';
import { getEmotionConfig } from '@/lib/emotions/config';
import { format } from 'date-fns';

interface RecentReflectionsProps {
  reflections: Reflection[];
}

export default function RecentReflections({ reflections }: RecentReflectionsProps) {
  if (reflections.length === 0) {
    return (
      <div className="modern-card p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Reflections</h2>
        <p className="text-gray-600">No reflections yet. Start your first reflection!</p>
      </div>
    );
  }

  return (
    <div className="modern-card p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Recent Reflections</h2>
        <Link
          href="/dashboard/library"
          className="text-sm font-medium text-tiffany-blue hover:text-tiffany-dark transition-colors"
        >
          View all →
        </Link>
      </div>
      <div className="space-y-4">
        {reflections.map((reflection) => {
          const config = getEmotionConfig(reflection.emotion as any);
          return (
            <Link
              key={reflection.id}
              href={`/dashboard/library/${reflection.id}`}
              className="block p-5 rounded-2xl border border-gray-100 hover:border-tiffany-blue/30 hover:bg-tiffany-soft/20 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-tiffany-blue/10 to-tiffany-light/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl">{config.emoji}</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold text-gray-900 group-hover:text-tiffany-blue transition-colors">{config.label}</div>
                  <div className="text-sm text-gray-500">
                    {format(new Date(reflection.created_at), 'MMM d, yyyy')}
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                {reflection.ai_summary}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

