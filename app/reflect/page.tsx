import ReflectionForm from '@/components/reflection/ReflectionForm';
import { createClient } from '@/lib/supabase/server';
import LinkButton from '@/components/ui/LinkButton';
import { LogIn } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ReflectPage() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  if (!supabaseConfigured) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('Supabase not configured; rendering /reflect without persistence.');
    }
    return (
      <div className="bg-black min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="modern-card p-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Supabase Configuration Required
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Please configure your Supabase credentials to enable journaling and reflection saving.
            </p>
          </div>
        </div>
      </div>
    );
  }

  let user = null;

  try {
    const supabase = await createClient();
    const {
      data: { user: supabaseUser },
    } = await supabase.auth.getUser();
    user = supabaseUser;
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('Supabase not available while rendering /reflect:', error);
    }
    return (
      <div className="bg-black min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="modern-card p-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Supabase Configuration Required
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Please configure your Supabase credentials to enable journaling and reflection saving.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const isAuthenticated = !!user;

  return (
    <div className="bg-black min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-5xl flex flex-col items-center gap-10">
        {!isAuthenticated && (
          <div className="modern-card p-12 text-center w-full max-w-3xl">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center">
              <LogIn className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Sign In to Save Your Reflections
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              You can still generate reflections right now. Sign in to make sure every session is saved to your library for ongoing spiritual muscle building.
            </p>
            <div className="flex justify-center">
              <LinkButton
                href="/login"
                variant="primary"
                size="lg"
                icon={<LogIn className="w-5 h-5" />}
              >
                Sign In or Create Account
              </LinkButton>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Don&apos;t worry—your current reflection will still generate even if you stay signed out.
            </p>
          </div>
        )}

        <div className="w-full max-w-3xl text-center space-y-4">
          {isAuthenticated ? (
            <div className="inline-block px-4 py-2 bg-green-900/50 border border-green-700 text-green-300 rounded-full text-sm font-medium mb-4">
              ✓ All reflections will be saved for your spiritual muscle building
            </div>
          ) : (
            <div className="inline-block px-4 py-2 bg-yellow-900/50 border border-yellow-700 text-yellow-300 rounded-full text-sm font-medium mb-4">
              ⚠️ Sign in to save reflections permanently — generating still works in guest mode
            </div>
          )}
          <h1 className="text-5xl font-bold text-white mb-3">Journal Your Emotions</h1>
          <p className="text-xl text-gray-300">
            {isAuthenticated
              ? 'Your reflections are being saved to build your spiritual muscles'
              : 'Generate reflections now; sign in to preserve them in your library'}
          </p>
        </div>

        <ReflectionForm isAuthenticated={isAuthenticated} />
      </div>
    </div>
  );
}

