import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import SignupForm from '@/components/auth/SignupForm';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function SignupPage() {
  // Check if Supabase is configured before trying to get user
  let user = null;
  
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const {
        data: { user: supabaseUser },
      } = await supabase.auth.getUser();
      user = supabaseUser;
      
      if (user) {
        redirect('/dashboard');
      }
    } catch (error) {
      // If Supabase fails, continue without user (allow signup attempt)
      if (process.env.NODE_ENV !== 'production') {
        console.warn('Supabase not available while rendering signup page:', error);
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-black">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Join Mend</h1>
          <p className="text-gray-300">Start your emotional healing journey today</p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}

