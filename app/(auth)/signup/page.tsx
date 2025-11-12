import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import SignupForm from '@/components/auth/SignupForm';

export default async function SignupPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#F8F6F3]">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Join Mend</h1>
          <p className="text-gray-600">Start your emotional healing journey today</p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}

