import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import LoginForm from '@/components/auth/LoginForm';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function LoginPage() {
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
      // If Supabase fails, continue without user (allow login attempt)
      if (process.env.NODE_ENV !== 'production') {
        console.warn('Supabase not available while rendering login page:', error);
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-black">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-gray-300">Sign in to continue your healing journey</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}

