import ReflectionForm from '@/components/reflection/ReflectionForm';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import ModernButton from '@/components/ui/ModernButton';
import { LogIn } from 'lucide-react';

export default async function TestReflectPage() {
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

  // If Supabase is configured but user is not authenticated, show login prompt
  if (supabaseConfigured && !isAuthenticated) {
    return (
      <div className="bg-black min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="modern-card p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center">
              <LogIn className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Sign In to Save Your Reflections
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              All reflections will be saved for your spiritual muscle building. 
              Please sign in or create an account to continue.
            </p>
            <div className="flex justify-center">
              <Link href="/login">
                <ModernButton variant="primary" size="lg" icon={<LogIn className="w-5 h-5" />}>
                  Sign In
                </ModernButton>
              </Link>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Don't have an account? You can create one directly from the Sign In page.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Show reflection form (either authenticated or Supabase not configured)
  return (
    <div className="bg-black min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          {isAuthenticated ? (
            <div className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-4">
              ✓ All reflections will be saved for your spiritual muscle building
            </div>
          ) : supabaseConfigured ? (
            <div className="inline-block px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-4">
              ⚠️ Sign in to save your reflections permanently
            </div>
          ) : (
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
              ℹ️ Test Mode - Reflections generated but not saved (Supabase not configured)
            </div>
          )}
          <h1 className="text-5xl font-bold text-white mb-3">Journal Your Emotions</h1>
          <p className="text-xl text-gray-300">
            {isAuthenticated 
              ? 'Your reflections are being saved to build your spiritual muscles'
              : supabaseConfigured
              ? 'Sign in to save your reflections permanently'
              : 'Generate reflections to build your spiritual muscles (configure Supabase to save)'}
          </p>
        </div>

        <ReflectionForm testMode={!isAuthenticated} />
      </div>
    </div>
  );
}

