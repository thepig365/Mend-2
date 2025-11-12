import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getReflections } from '@/lib/db/queries';
import ReflectionLibrary from '@/components/library/ReflectionLibrary';

export default async function LibraryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const reflections = await getReflections(user.id);

  return (
    <div className="bg-[#F8F6F3]">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reflection Library</h1>
          <p className="text-gray-600">
            Browse and search through all your reflections.
          </p>
        </div>

        <ReflectionLibrary reflections={reflections} />
      </div>
    </div>
  );
}

