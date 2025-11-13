import { createBrowserClient } from '@supabase/ssr';

const missingSupabaseConfigMessage =
  'Supabase environment variables are missing. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.';

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(missingSupabaseConfigMessage);
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

