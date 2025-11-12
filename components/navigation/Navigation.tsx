'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [supabaseAvailable, setSupabaseAvailable] = useState(false);

  useEffect(() => {
    let mounted = true;

    // Check if Supabase is configured
    const hasSupabase = !!(
      process.env.NEXT_PUBLIC_SUPABASE_URL && 
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

    if (!hasSupabase) {
      // Supabase not configured, run in test mode
      if (mounted) {
        setUser(null);
        setLoading(false);
        setSupabaseAvailable(false);
      }
      return;
    }

    setSupabaseAvailable(true);
    const supabase = createClient();

    const getUser = async () => {
      try {
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();
        if (mounted) {
          if (error) {
            console.error('Error getting user:', error);
          }
          setUser(user);
          setLoading(false);
        }
      } catch (error) {
        console.error('Error getting user:', error);
        if (mounted) {
          setLoading(false);
        }
      }
    };
    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      if (subscription) {
        subscription.unsubscribe();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = async () => {
    if (supabaseAvailable) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push('/');
    router.refresh();
  };

  const isActive = (path: string) => pathname === path;

  if (loading) {
    return (
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F8F6F3]/98 border-b border-gray-200/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-tiffany-blue tracking-tight">
            Mend
          </Link>
          <div className="w-32 h-8 bg-gray-200 animate-pulse rounded"></div>
        </div>
      </header>
    );
  }

  if (user) {
    // Authenticated navigation
    return (
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F8F6F3]/98 border-b border-gray-200/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/dashboard"
              className="text-2xl font-bold text-tiffany-blue tracking-tight hover:text-tiffany-dark transition-colors"
            >
              Mend
            </Link>
            <nav className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
              <Link
                href="/dashboard"
                className={`font-medium transition-colors ${
                  isActive('/dashboard')
                    ? 'text-tiffany-blue'
                    : 'text-muted hover:text-tiffany-blue'
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/reflect"
                className={`font-medium transition-colors ${
                  isActive('/dashboard/reflect')
                    ? 'text-tiffany-blue'
                    : 'text-muted hover:text-tiffany-blue'
                }`}
              >
                Reflect
              </Link>
              <Link
                href="/dashboard/mood"
                className={`font-medium transition-colors ${
                  isActive('/dashboard/mood')
                    ? 'text-tiffany-blue'
                    : 'text-muted hover:text-tiffany-blue'
                }`}
              >
                Mood
              </Link>
              <Link
                href="/dashboard/library"
                className={`font-medium transition-colors ${
                  pathname?.startsWith('/dashboard/library')
                    ? 'text-tiffany-blue'
                    : 'text-muted hover:text-tiffany-blue'
                }`}
              >
                Library
              </Link>
            </nav>
            <button
              onClick={handleLogout}
              className="text-muted hover:text-tiffany-blue font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
    );
  }

  // Unauthenticated navigation
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F8F6F3]/98 border-b border-gray-200/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold text-tiffany-blue tracking-tight hover:text-tiffany-dark transition-colors"
          >
            Mend
          </Link>
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            <Link
              href="/test/reflect"
              className={`font-medium transition-colors ${
                isActive('/test/reflect')
                  ? 'text-tiffany-blue'
                  : 'text-muted hover:text-tiffany-blue'
              }`}
            >
              Test Reflection
            </Link>
            <Link
              href="/test/mood"
              className={`font-medium transition-colors ${
                isActive('/test/mood')
                  ? 'text-tiffany-blue'
                  : 'text-muted hover:text-tiffany-blue'
              }`}
            >
              Test Mood
            </Link>
            <Link
              href="/about"
              className={`font-medium transition-colors ${
                isActive('/about')
                  ? 'text-tiffany-blue'
                  : 'text-muted hover:text-tiffany-blue'
              }`}
            >
              About
            </Link>
          </nav>
          <Link
            href="/signup"
            className="px-4 py-2 bg-tiffany-blue text-white rounded-full font-medium hover:bg-tiffany-dark transition-colors shadow-sm hover:shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

