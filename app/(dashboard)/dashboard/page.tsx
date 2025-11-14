import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getReflectionStats, getReflections, getMoodEntries } from '@/lib/db/queries';
import DashboardStats from '@/components/dashboard/DashboardStats';
import RecentReflections from '@/components/dashboard/RecentReflections';
import MoodChart from '@/components/dashboard/MoodChart';
import QuickActions from '@/components/dashboard/QuickActions';
import Link from 'next/link';
import LinkButton from '@/components/ui/LinkButton';
import { Sparkles, TrendingUp, Heart } from 'lucide-react';

export default async function DashboardPage() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  if (!supabaseConfigured) {
    return (
      <div className="bg-black min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-12 max-w-3xl">
          <div className="modern-card p-10 text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Supabase Configuration Required</h1>
            <p className="text-lg text-gray-300">
              To view your dashboard, please add <code className="bg-gray-800 px-2 py-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> and
              <code className="bg-gray-800 px-2 py-1 rounded ml-2">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to your <code>.env.local</code>,
              then restart the development server.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const [stats, reflections, moodEntries] = await Promise.all([
    getReflectionStats(user.id),
    getReflections(user.id, 5),
    getMoodEntries(user.id, 7),
  ]);

  return (
    <div className="bg-black min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header - Enhanced */}
        <div className="mb-12 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 tracking-tight">
                Welcome Back
              </h1>
              <p className="text-xl md:text-2xl text-gray-300">
                Here is your healing journey overview
              </p>
            </div>
            <LinkButton
              href="/reflect"
              variant="primary"
              size="lg"
              icon={<Sparkles className="w-5 h-5" />}
              className="inline-block"
            >
              New Reflection
            </LinkButton>
          </div>
        </div>

        {/* Stats - Enhanced */}
        <div className="mb-8">
          <DashboardStats stats={stats} />
        </div>

        {/* Quick Actions - Enhanced */}
        <div className="mb-12">
          <QuickActions />
        </div>

        {/* Main Content Grid - Enhanced */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Mood Chart - Enhanced */}
          <div className="modern-card p-8 animate-scale-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-white">Mood Trends</h2>
            </div>
            <MoodChart moodEntries={moodEntries} />
          </div>

          {/* Recent Reflections - Enhanced */}
          <div className="modern-card p-8 animate-scale-in" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-white">Recent Reflections</h2>
              </div>
              <Link href="/dashboard/library" className="text-tiffany-blue hover:text-tiffany-light font-semibold text-sm">
                View All →
              </Link>
            </div>
            <RecentReflections reflections={reflections} />
          </div>
        </div>
      </div>
    </div>
  );
}
