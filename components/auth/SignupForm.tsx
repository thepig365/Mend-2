'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { validateEmail, validatePassword } from '@/lib/validation';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const router = useRouter();
  const [clientState] = useState(() => {
    try {
      return {
        client: createClient(),
        error: null as string | null,
      };
    } catch (initializationError: any) {
      console.error('Supabase client failed to initialize in SignupForm:', initializationError);
      return {
        client: null,
        error:
          'Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment to enable account creation.',
      };
    }
  });
  const supabase = clientState.client;
  const supabaseInitError = clientState.error;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!supabase) {
      setError(supabaseInitError || 'Supabase is not configured. Please add your Supabase environment keys and restart the app.');
      setLoading(false);
      return;
    }

    // Note: We'll let Supabase handle the error if not configured

    // Validate email
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    // Validate password
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      setError(passwordValidation.error || 'Invalid password');
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) throw error;

      // Check if email confirmation is required
      if (data.user && !data.session) {
        // Email confirmation required - try to auto-confirm in development
        try {
          const confirmResponse = await fetch('/api/auth/auto-confirm', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId: data.user.id,
              email: email,
            }),
          });
          
          if (confirmResponse.ok) {
            // Auto-confirmed, sign in and redirect
            const { error: signInError } = await supabase.auth.signInWithPassword({
              email,
              password,
            });
            if (!signInError) {
              router.push('/dashboard');
              router.refresh();
              return;
            }
          }
        } catch (e) {
          // Auto-confirm failed, show email confirmation message
          console.log('Auto-confirm not available:', e);
        }
        // Email confirmation required
        setNeedsConfirmation(true);
        setSuccess(true);
      } else if (data.session) {
        // User is immediately authenticated (email confirmation disabled)
        router.push('/dashboard');
        router.refresh();
      }
    } catch (error: any) {
      console.error('Sign up error:', error);
      // Provide more helpful error messages
      if (error.message?.includes('already registered') || error.message?.includes('already exists')) {
        setError('An account with this email already exists. Please sign in instead.');
      } else if (error.message?.includes('network') || error.message?.includes('fetch')) {
        setError('Network error. Please check your internet connection and try again.');
      } else {
        setError(error.message || 'An error occurred while creating your account. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!supabase) {
    return (
      <div className="bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-700 text-center space-y-4">
        <div className="text-5xl">🛠️</div>
        <h2 className="text-2xl font-bold text-white">Supabase Configuration Needed</h2>
        <p className="text-gray-300">
          {supabaseInitError ||
            'Supabase environment variables are missing. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file, then restart the dev server.'}
        </p>
        <p className="text-sm text-gray-500">
          After the keys are configured, refresh this page to enable account creation and login.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-700">
      {success && needsConfirmation ? (
        <div className="text-center">
          <div className="text-5xl mb-4">✉️</div>
          <h2 className="text-2xl font-bold text-white mb-3">Check Your Email</h2>
          <p className="text-gray-300 mb-4">
            We have sent a confirmation email to <strong className="text-white">{email}</strong>
          </p>
          <p className="text-sm text-gray-400 mb-6">
            Please click the link in the email to confirm your account and complete your registration.
          </p>
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}
          <div className="space-y-3">
            <button
              onClick={async () => {
                setLoading(true);
                setError(null);
                if (!supabase) {
                  setError(supabaseInitError || 'Supabase is not configured.');
                  setLoading(false);
                  return;
                }
                const { error } = await supabase.auth.resend({
                  type: 'signup',
                  email: email,
                });
                if (error) {
                  setError('Failed to resend email. Please try again.');
                } else {
                  setError(null);
                  alert('Confirmation email resent! Please check your inbox.');
                }
                setLoading(false);
              }}
              disabled={loading}
              className="w-full py-3 bg-tiffany-blue text-white rounded-lg font-semibold hover:bg-tiffany-dark transition-colors disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Resend Confirmation Email'}
            </button>
            <Link
              href="/login"
              className="block w-full py-3 border-2 border-gray-600 rounded-lg font-semibold hover:border-gray-500 transition-colors text-center text-gray-300 hover:text-white"
            >
              Back to Login
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-2">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-tiffany-blue focus:border-transparent bg-gray-800 text-white placeholder:text-gray-500"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-tiffany-blue focus:border-transparent bg-gray-800 text-white placeholder:text-gray-500"
            placeholder="yourname@gmail.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-tiffany-blue focus:border-transparent bg-gray-800 text-white placeholder:text-gray-500"
            placeholder="••••••••"
          />
          <p className="mt-1 text-sm text-gray-400">Must be at least 6 characters</p>
        </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-tiffany-blue text-white rounded-lg font-semibold hover:bg-tiffany-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
      )}

      {!success && (
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-300">
            Already have an account?{' '}
            <Link href="/login" className="text-tiffany-blue font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}

