'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [supabaseAvailable, setSupabaseAvailable] = useState(false);

  useEffect(() => {
    let mounted = true;

    const hasSupabase = !!(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

    if (!hasSupabase) {
      if (mounted) {
        setUser(null);
        setLoading(false);
        setSupabaseAvailable(false);
      }
      return;
    }

    let supabase: ReturnType<typeof createClient> | null = null;

    try {
      supabase = createClient();
      setSupabaseAvailable(true);
    } catch (error) {
      console.warn('Supabase unavailable in navigation:', error);
      if (mounted) {
        setUser(null);
        setLoading(false);
        setSupabaseAvailable(false);
      }
      return;
    }

    const getUser = async () => {
      try {
        const {
          data: { user },
          error,
        } = await supabase!.auth.getUser();
        if (mounted) {
          if (error) {
            console.warn('Error getting user:', error);
          }
          setUser(user);
          setLoading(false);
        }
      } catch (error) {
        console.warn('Error getting user:', error);
        if (mounted) {
          setLoading(false);
        }
      }
    };

    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    if (supabaseAvailable) {
      try {
        const supabase = createClient();
        await supabase.auth.signOut();
      } catch (error) {
        console.warn('Failed to sign out:', error);
      }
    }
    router.push('/');
    router.refresh();
  };

  const navItems: Array<{
    href: string;
    label: string;
    match: (path: string) => boolean;
  }> = [
    { href: '/dashboard', label: 'Dashboard', match: (path) => path === '/dashboard' },
    { href: '/dashboard/reflect', label: 'Reflect', match: (path) => path.startsWith('/dashboard/reflect') },
    { href: '/dashboard/mood', label: 'Mood', match: (path) => path.startsWith('/dashboard/mood') },
    { href: '/dashboard/library', label: 'Library', match: (path) => path.startsWith('/dashboard/library') },
    { href: '/reflect', label: 'Journal', match: (path) => path === '/reflect' },
    { href: '/about', label: 'About', match: (path) => path.startsWith('/about') },
  ];

  const renderNavLinks = () =>
    navItems.map(({ href, label, match }) => {
      const isActive = match(pathname);
      return (
        <Link
          key={href}
          href={href}
          className={`relative px-1 text-sm font-semibold tracking-wide uppercase transition-colors duration-200 ${
            isActive
              ? 'text-tiffany-blue after:absolute after:left-0 after:-bottom-2 after:h-0.5 after:w-full after:rounded-full after:bg-tiffany-blue'
              : 'text-gray-300 hover:text-tiffany-blue'
          }`}
        >
          {label}
        </Link>
      );
    });

  if (loading) {
    return (
      <header className="sticky top-0 z-50 backdrop-blur-md bg-black/98 border-b border-gray-700/50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-6">
          <Link href="/" className="text-2xl font-bold text-tiffany-blue tracking-tight">
            Mend
          </Link>
          <div className="hidden md:flex items-center gap-6 mx-auto">
            <div className="w-[480px] h-4 bg-gray-700/60 animate-pulse rounded-full" />
          </div>
          <div className="h-9 w-24 bg-gray-700/70 animate-pulse rounded-full" />
        </div>
      </header>
    );
  }

  if (user) {
    // Authenticated navigation
    return (
      <header className="sticky top-0 z-50 backdrop-blur-md bg-black/98 border-b border-gray-700/50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-6">
          <Link
            href="/dashboard"
            className="text-2xl font-bold text-tiffany-blue tracking-tight hover:text-tiffany-dark transition-colors"
          >
            Mend
          </Link>
          <nav className="hidden md:flex items-center gap-6 mx-auto">
            {renderNavLinks()}
          </nav>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-full bg-gray-800/80 border border-gray-700 text-sm font-semibold text-gray-200 hover:bg-gray-800 hover:text-white transition-colors"
          >
            Logout
          </button>
        </div>
      </header>
    );
  }

  // Unauthenticated navigation
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-black/98 border-b border-gray-700/50">
      <div className="container mx-auto px-4 py-4 flex items-center gap-6">
        <Link
          href="/"
          className="text-2xl font-bold text-tiffany-blue tracking-tight hover:text-tiffany-dark transition-colors"
        >
          Mend
        </Link>
        <nav className="hidden md:flex items-center gap-6 mx-auto">
          {renderNavLinks()}
        </nav>
        <Link
          href="/signup"
          className="px-5 py-2 bg-tiffany-blue text-white rounded-full text-sm font-semibold tracking-wide uppercase hover:bg-tiffany-dark transition-colors shadow-sm hover:shadow-md"
        >
          Get Started
        </Link>
      </div>
    </header>
  );
}

