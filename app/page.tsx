import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  let user = null;
  
  // Only check for user if Supabase is configured
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const {
        data: { user: supabaseUser },
      } = await supabase.auth.getUser();
      user = supabaseUser;
      
      if (user) {
        redirect('/dashboard');
      }
    } catch (error) {
      // If Supabase fails, continue without user (test mode)
      console.warn('Supabase not available, running in test mode');
    }
  }

  return (
    <div className="bg-gradient-to-b from-[#F8F6F3] via-white to-[#F8F6F3]">
        <section className="relative py-32 px-4 overflow-hidden">
          <div className="container mx-auto max-w-5xl text-center animate-fade-in">
            <div className="mb-8 inline-block">
              <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center shadow-lg">
                <span className="text-4xl">🕊️</span>
              </div>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-gray-900 tracking-tight leading-tight">
              Your Path to
              <br />
              <span className="bg-gradient-to-r from-tiffany-blue via-tiffany-light to-tiffany-blue bg-clip-text text-transparent">
                Emotional Healing
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              An emotional healing ecosystem that unites AI-guided digital
              reflection with real-world art therapy and community connection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/test/reflect"
                className="group px-10 py-5 bg-gradient-to-r from-tiffany-blue to-tiffany-light text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-tiffany-blue/25 transition-all duration-300 text-lg transform hover:scale-105"
              >
                Try Reflection (Test Mode)
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Link>
              <Link
                href="/how-it-works"
                className="px-10 py-5 border-2 border-gray-200 rounded-2xl font-semibold hover:border-tiffany-blue/50 hover:bg-white/80 transition-all duration-300 text-lg text-gray-700 hover:text-tiffany-blue"
              >
                Learn More
              </Link>
            </div>
          </div>
          <div
            className="absolute inset-0 -z-10"
            aria-hidden="true"
          >
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-br from-tiffany-blue/20 to-tiffany-light/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute top-40 right-1/4 w-96 h-96 bg-gradient-to-br from-tiffany-light/15 to-tiffany-blue/5 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
            <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-br from-tiffany-soft/20 to-transparent rounded-full blur-3xl" />
          </div>
        </section>

        <section className="py-24 px-4 bg-white">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 tracking-tight">
                How Mend Works
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                A simple, beautiful way to support your emotional wellbeing
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="modern-card p-10 group cursor-pointer">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">🕊️</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  Emotion Intelligence
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  AI-powered emotional understanding that personalizes your
                  reflection experience based on your unique feelings.
                </p>
              </div>
              <div className="modern-card p-10 group cursor-pointer">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">🎨</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  Art Therapy
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Connect with Bayview Hub for art therapy workshops, gallery
                  exhibitions, and creative expression.
                </p>
              </div>
              <div className="modern-card p-10 group cursor-pointer">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">🌿</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  Community
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Join healing gardens, support groups, and local meetups to
                  build meaningful connections.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 px-4 bg-gradient-to-b from-white via-tiffany-soft/20 to-white">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="modern-card p-12 md:p-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 tracking-tight">
                Bridge Digital Reflection with Physical Connection
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                Mend is more than an app — it's a pathway back to connection.
                Start your journey online, then join us at Bayview Hub for
                in-person healing experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/test/reflect"
                  className="inline-block px-10 py-5 bg-gradient-to-r from-tiffany-blue to-tiffany-light text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-tiffany-blue/25 transition-all duration-300 text-lg transform hover:scale-105"
                >
                  Try Reflection
                </Link>
                <Link
                  href="/test/mood"
                  className="inline-block px-10 py-5 border-2 border-tiffany-blue/30 rounded-2xl font-semibold hover:border-tiffany-blue/50 hover:bg-tiffany-soft/50 transition-all duration-300 text-lg text-tiffany-blue"
                >
                  Try Mood Tracking
                </Link>
              </div>
            </div>
          </div>
        </section>
    </div>
  );
}

