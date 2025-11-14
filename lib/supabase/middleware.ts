import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const missingSupabaseConfigMessage =
  'Supabase environment variables are missing. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.';

const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/signup',
  '/about',
  '/how-it-works',
  '/reflect',
  '/disclaimer',
  '/api/content',
  '/api/reflections/create',
  '/api/auth/auto-confirm',
  '/api/auth/callback',
];

function isPublicRoute(pathname: string) {
  if (pathname === '/') {
    return true;
  }

  return PUBLIC_ROUTES.some((route) => {
    if (route === '/') return pathname === '/';
    return pathname === route || pathname.startsWith(`${route}/`);
  });
}

export async function updateSession(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(missingSupabaseConfigMessage);
  }

  const supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value;
      },
      set(name: string, value: string, options?: Parameters<typeof supabaseResponse.cookies.set>[2]) {
        supabaseResponse.cookies.set(name, value, options);
      },
      remove(name: string, options?: Parameters<typeof supabaseResponse.cookies.set>[2]) {
        supabaseResponse.cookies.set(name, '', {
          ...options,
          maxAge: 0,
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isPublicRoute(request.nextUrl.pathname)) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/login';
    redirectUrl.searchParams.set('redirect', request.nextUrl.pathname);
    return NextResponse.redirect(redirectUrl);
  }

  return supabaseResponse;
}

