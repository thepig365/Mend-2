import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function ConfirmPage({
  searchParams,
}: {
  searchParams: { token_hash?: string; type?: string; next?: string };
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect('/dashboard');
  }

  const tokenHash = searchParams.token_hash;
  const type = searchParams.type;
  const next = searchParams.next ?? '/dashboard';

  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type: type as any,
      token_hash: tokenHash,
    });

    if (!error) {
      redirect(next);
    }
  }

  redirect('/login?error=invalid_token');
}

