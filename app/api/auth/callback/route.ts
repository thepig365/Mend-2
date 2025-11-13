import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const { event, session } = await request.json();
    const supabase = await createClient();

    if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') && session) {
      const { access_token, refresh_token } = session;
      if (access_token && refresh_token) {
        const { error } = await supabase.auth.setSession({
          access_token,
          refresh_token,
        });
        if (error) {
          return NextResponse.json({ error: error.message }, { status: 500 });
        }
      }
    }

    if (event === 'SIGNED_OUT') {
      await supabase.auth.signOut();
    }

    return NextResponse.json({ status: 'ok' });
  } catch (error: any) {
    console.error('Auth callback error:', error);
    return NextResponse.json({ error: error.message || 'Failed to sync auth session' }, { status: 500 });
  }
}
