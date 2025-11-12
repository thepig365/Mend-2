import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getMoodEntries } from '@/lib/db/queries';
import MoodTracker from '@/components/mood/MoodTracker';
import MoodHistory from '@/components/mood/MoodHistory';

export default async function MoodPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const moodEntries = await getMoodEntries(user.id, 30);

  return (
    <div className="bg-[#F8F6F3]">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mood Tracking</h1>
          <p className="text-gray-600">
            Track your emotional journey and see patterns over time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <MoodTracker />
          <MoodHistory moodEntries={moodEntries} />
        </div>
      </div>
    </div>
  );
}
