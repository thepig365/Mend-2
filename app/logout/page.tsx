'use client';

import { useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    const clearSession = async () => {
      try {
        // Clear Supabase session
        if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
          const supabase = createClient();
          await supabase.auth.signOut();
        }
        
        // Clear localStorage
        if (typeof window !== 'undefined') {
          localStorage.clear();
        }
        
        // Clear sessionStorage
        if (typeof window !== 'undefined') {
          sessionStorage.clear();
        }
        
        // Redirect to login
        router.push('/login');
        router.refresh();
      } catch (error) {
        console.error('Error clearing session:', error);
        // Still redirect even if there's an error
        router.push('/login');
        router.refresh();
      }
    };

    clearSession();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-tiffany-blue mx-auto mb-4"></div>
        <p className="text-gray-300">Clearing session...</p>
      </div>
    </div>
  );
}

