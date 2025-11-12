import ReflectionForm from '@/components/reflection/ReflectionForm';
import { createClient } from '@/lib/supabase/server';
import LinkButton from '@/components/ui/LinkButton';
import { LogIn } from 'lucide-react';

export default async function ReflectPage() {
  // Check if user is logged in (only if Supabase is configured)
  let user = null;
  let isAuthenticated = false;
  let supabaseConfigured = false;

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    supabaseConfigured = true;
    try {
      const supabase = await createClient();
      const {
        data: { user: supabaseUser },
      } = await supabase.auth.getUser();
      user = supabaseUser;
      isAuthenticated = !!user;
    } catch (error) {
      console.warn('Supabase not available');
    }
  }

  const showSigninPrompt = supabaseConfigured && !isAuthenticated;

  return (
    <div className="bg-black min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {showSigninPrompt && (
          <div className="modern-card p-12 text-center mb-12">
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

        <div className="mb-8">
          {isAuthenticated ? (
            <div className="inline-block px-4 py-2 bg-green-900/50 border border-green-700 text-green-300 rounded-full text-sm font-medium mb-4">
              ✓ All reflections will be saved for your spiritual muscle building
            </div>
          ) : supabaseConfigured ? (
            <div className="inline-block px-4 py-2 bg-yellow-900/50 border border-yellow-700 text-yellow-300 rounded-full text-sm font-medium mb-4">
              ⚠️ Sign in to save reflections permanently — generating still works in guest mode
            </div>
          ) : null}
          <h1 className="text-5xl font-bold text-white mb-3">Journal Your Emotions</h1>
          <p className="text-xl text-gray-300">
            {isAuthenticated
              ? 'Your reflections are being saved to build your spiritual muscles'
              : supabaseConfigured
              ? 'Generate reflections now; sign in to preserve them in your library'
              : 'Generate reflections to build your spiritual muscles'}
          </p>
          {!supabaseConfigured && (
            <p className="text-sm text-gray-500 mt-3 italic">
              Demo mode: reflections reset each session. Add your Supabase credentials to save them automatically.
            </p>
          )}
        </div>

        <ReflectionForm />
      </div>
    </div>
  );
}

