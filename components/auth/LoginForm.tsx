'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { validateEmail, validatePassword } from '@/lib/validation';

export default function LoginForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Note: We'll let Supabase handle the error if not configured

    // Validate email
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    try {
      if (isSignUp) {
        // Sign up - no email confirmation needed
        const passwordValidation = validatePassword(password);
        if (!passwordValidation.valid) {
          setError(passwordValidation.error || 'Invalid password');
          setLoading(false);
          return;
        }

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

        // Auto-confirm user (disable email confirmation)
        if (data.user) {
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
              // Auto-confirmed, sign in automatically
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
            console.log('Auto-confirm not available, trying direct sign in:', e);
            // Try to sign in anyway (if email confirmation is disabled in Supabase)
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
        }

        // If we get here, sign up succeeded but auto-login didn't work
        // Try signing in
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (!signInError) {
          router.push('/dashboard');
          router.refresh();
        } else {
          throw signInError;
        }
      } else {
        // Sign in
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push('/dashboard');
        router.refresh();
      }
    } catch (error: any) {
      console.error('Sign in error:', error);
      // Provide more helpful error messages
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

  return (
    <div className="bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-700">
      {/* Toggle between Sign In and Sign Up */}
      <div className="flex gap-2 mb-6 p-1 bg-gray-800 rounded-lg">
        <button
          type="button"
          onClick={() => {
            setIsSignUp(false);
            setError(null);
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
            No email confirmation required. Your account is ready immediately.
          </p>
        </div>
      )}
    </div>
  );
}

