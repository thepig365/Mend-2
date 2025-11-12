import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function ConfirmPage({
  searchParams,
}: {
  searchParams: { token_hash?: string; type?: string };
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If already authenticated, redirect to dashboard
  if (user) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#F8F6F3]">
      <div className="w-full max-w-md text-center">
        <div className="text-5xl mb-4">✉️</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Confirming Your Email</h1>
        <p className="text-gray-600">
          Please wait while we confirm your email address...
        </p>
      </div>
    </div>
  );
}

