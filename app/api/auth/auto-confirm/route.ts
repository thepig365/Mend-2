import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Development only - auto-confirms user after signup
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, email } = body;

    if (!userId && !email) {
      return NextResponse.json(
        { error: 'User ID or email required' },
        { status: 400 }
      );
    }

    // Only allow in development
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        { error: 'Not available in production' },
        { status: 403 }
      );
    }

    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        { error: 'Service role key not configured' },
        { status: 500 }
      );
    }

    // Use service role key to auto-confirm
    const adminClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    let targetUserId = userId;

    // If we have email but not userId, find the user
    if (!targetUserId && email) {
      const { data: users, error: listError } = await adminClient.auth.admin.listUsers();
      if (listError) throw listError;
      const user = users.users.find((u) => u.email === email);
      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }
      targetUserId = user.id;
    }

    const { error } = await adminClient.auth.admin.updateUserById(targetUserId, {
      email_confirm: true,
    });

    if (error) throw error;

    return NextResponse.json({ success: true, userId: targetUserId });
  } catch (error: any) {
    console.error('Error auto-confirming user:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to confirm user' },
      { status: 500 }
    );
  }
}

