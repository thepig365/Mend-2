'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter, useSearchParams } from 'next/navigation';
import { validateEmail, validatePassword } from '@/lib/validation';
import type { Session } from '@supabase/supabase-js';

export default function LoginForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [clientState] = useState(() => {
    try {
      return {
        client: createClient(),
        error: null as string | null,
      };
    } catch (initializationError: any) {
      console.error('Supabase client failed to initialize in LoginForm:', initializationError);
      return {
        client: null,
        error:
          'Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment to enable sign in.',
      };
    }
  });
  const supabase = clientState.client;
  const supabaseInitError = clientState.error;

  const redirectTo = searchParams.get('redirect') || '/dashboard';

  const syncSessionWithServer = async (session: Session | null) => {
    if (!session) return;
    await fetch('/api/auth/callback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ event: 'SIGNED_IN', session }),
    }).catch((error) => {
      console.warn('Failed to sync session with server:', error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!supabase) {
      setError(supabaseInitError || 'Supabase is not configured. Please configure your Supabase environment keys.');
      setLoading(false);
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    try {
      if (isSignUp) {
        const passwordValidation = validatePassword(password);
        if (!passwordValidation.valid) {
          setError(passwordValidation.error || 'Invalid password');
          setLoading(false);
          return;
        }

        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        });

        if (signUpError) throw signUpError;

        setSuccessMessage('Account created! Please check your inbox to confirm your email before signing in.');
        setIsSignUp(false);
        setPassword('');
        setFullName('');
        setLoading(false);
        return;
      }

      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        if (signInError.message?.includes('Email not confirmed')) {
          setError('Please confirm your email address before signing in. Check your inbox for a confirmation email.');
        } else if (signInError.message?.includes('Invalid login credentials')) {
          setError('Invalid email or password. Please check your credentials and try again.');
        } else if (signInError.message?.includes('Session not found') || signInError.message?.includes('refresh_token_not_found')) {
          setError('Your session could not be started automatically. Please try signing in again.');
        } else {
          setError(signInError.message || 'Unable to sign in. Please try again.');
        }
        setLoading(false);
        return;
      }

      await syncSessionWithServer(signInData.session ?? null);

      if (typeof window !== 'undefined') {
        window.location.assign(redirectTo);
      } else {
        router.replace(redirectTo);
        router.refresh();
      }
    } catch (error: any) {
      console.error('Sign in error:', error);
      if (error.message?.includes('Invalid login credentials')) {
        setError('Invalid email or password. Please check your credentials and try again.');
      } else if (error.message?.includes('Email not confirmed')) {
        setError('Please confirm your email address before signing in. Check your inbox for a confirmation email.');
      } else if (error.message?.includes('network') || error.message?.includes('fetch')) {
        setError('Network error. Please check your internet connection and try again.');
      } else {
        setError(error.message || 'An error occurred while signing in. Please try again.');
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
          Once the keys are in place, refresh this page to enable sign in and sign up.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-700">
      <div className="flex gap-2 mb-6 p-1 bg-gray-800 rounded-lg">
        <button
          type="button"
          onClick={() => {
            setIsSignUp(false);
            setError(null);
            setSuccessMessage(null);
          }}
          className={`flex-1 py-2 px-4 rounded-md font-semibold transition-all ${
            !isSignUp
              ? 'bg-gray-700 text-tiffany-blue shadow-sm'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setIsSignUp(true);
            setError(null);
            setSuccessMessage(null);
          }}
          className={`flex-1 py-2 px-4 rounded-md font-semibold transition-all ${
            isSignUp
              ? 'bg-gray-700 text-tiffany-blue shadow-sm'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Create Account
        </button>
      </div>

      {successMessage && !isSignUp && (
        <div className="mb-6 bg-green-900/40 border border-green-700 text-green-200 px-4 py-3 rounded-lg text-sm">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {isSignUp && (
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-2">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required={isSignUp}
              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-tiffany-blue focus:border-transparent bg-gray-800 text-white placeholder:text-gray-500"
              placeholder="John Doe"
            />
          </div>
        )}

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
          {isSignUp && (
            <p className="mt-1 text-sm text-gray-500">Must be at least 6 characters</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-tiffany-blue text-white rounded-lg font-semibold hover:bg-tiffany-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading
            ? isSignUp
              ? 'Creating account...'
              : 'Signing in...'
            : isSignUp
            ? 'Create Account'
            : 'Sign In'}
        </button>
      </form>

      {!isSignUp && (
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-400">
            After creating an account, please confirm your email before signing in.
          </p>
        </div>
      )}
    </div>
  );
}

