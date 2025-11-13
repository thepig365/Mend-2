import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getMoodEntries } from '@/lib/db/queries';
import MoodDashboardView from '@/components/mood/MoodDashboardView';
import { Emotion } from '@/types';

export default async function MoodPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  let moodEntries: any[] = [];
  try {
    moodEntries = await getMoodEntries(user.id, 30);
  } catch (error) {
    console.warn('Unable to fetch mood entries:', error);
    moodEntries = [];
  }

  const normalizedEntries = moodEntries.map((entry) => ({
    id: entry.id,
    emotion: entry.emotion as Emotion,
    intensity: entry.intensity,
    notes: entry.notes ?? null,
    created_at: entry.created_at || entry.createdAt || new Date().toISOString(),
  }));

  return <MoodDashboardView initialEntries={normalizedEntries} />;
}
