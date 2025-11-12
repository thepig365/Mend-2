import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import ReflectionForm from '@/components/reflection/ReflectionForm';

export default async function ReflectPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="bg-[#F8F6F3]">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">New Reflection</h1>
          <p className="text-gray-600">
            Share how you're feeling and receive a personalized reflection.
          </p>
        </div>

        <ReflectionForm />
      </div>
    </div>
  );
}

