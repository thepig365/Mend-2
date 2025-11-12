import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getReflectionStats, getReflections, getMoodEntries } from '@/lib/db/queries';
import DashboardStats from '@/components/dashboard/DashboardStats';
import RecentReflections from '@/components/dashboard/RecentReflections';
import MoodChart from '@/components/dashboard/MoodChart';
import QuickActions from '@/components/dashboard/QuickActions';
import Link from 'next/link';

export default async function DashboardPage() {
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
    <div className="bg-gradient-to-b from-[#F8F6F3] to-white min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">Welcome Back</h1>
          <p className="text-xl text-gray-600">Here's your healing journey overview</p>
        </div>

        <DashboardStats stats={stats} />

        <QuickActions />

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <MoodChart moodEntries={moodEntries} />
          <RecentReflections reflections={reflections} />
        </div>
      </div>
    </div>
  );
}

