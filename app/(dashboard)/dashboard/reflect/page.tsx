import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import ReflectionForm from '@/components/reflection/ReflectionForm';

export default async function ReflectPage() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  if (!supabaseConfigured) {
    return (
      <div className="bg-[#F8F6F3] min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-12 max-w-3xl">
          <div className="modern-card p-10 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Supabase Configuration Required</h1>
            <p className="text-lg text-gray-600">
              Add <code className="bg-gray-200 px-2 py-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> and
              <code className="bg-gray-200 px-2 py-1 rounded ml-2">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to your <code>.env.local</code> file, then
              restart the server to enable your private reflection space.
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

  return (
    <div className="bg-[#F8F6F3]">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">New Reflection</h1>
          <p className="text-gray-600">
            Share how you are feeling and receive a personalized reflection.
          </p>
        </div>

        <ReflectionForm />
      </div>
    </div>
  );
}

