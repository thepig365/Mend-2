import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import ModernButton from '@/components/ui/ModernButton';
import LinkButton from '@/components/ui/LinkButton';
import FeatureCard from '@/components/ui/FeatureCard';
import { ArrowRight, Sparkles, Heart, BookOpen } from 'lucide-react';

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
      // If Supabase fails, continue without user
      if (process.env.NODE_ENV !== 'production') {
        console.warn('Supabase not available while rendering home page:', error);
      }
    }
  }

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section - Inspired by Calm/Headspace */}
      <section className="relative py-20 md:py-32 px-4 overflow-hidden min-h-[90vh] flex items-center">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center animate-fade-in">
            {/* Logo/Icon */}
            <div className="mb-8 inline-block animate-float">
              <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center shadow-2xl shadow-tiffany-blue/20">
                <span className="text-5xl md:text-6xl">🕊️</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white tracking-tight leading-tight">
              Your Path to
              <br />
              <span className="bg-gradient-to-r from-tiffany-blue via-tiffany-light to-tiffany-blue bg-clip-text text-transparent">
                Emotional Healing
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              An emotional healing ecosystem that unites AI-guided digital
              reflection with real-world art therapy and community connection.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <LinkButton 
                href="/reflect"
                variant="primary" 
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                className="inline-block"
              >
                Start Your Journey
              </LinkButton>
              <LinkButton 
                href="/how-it-works"
                variant="secondary" 
                size="lg"
                className="inline-block"
              >
                Learn More
              </LinkButton>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-tiffany-blue" />
                <span className="font-medium text-white">AI-Powered Reflections</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-tiffany-blue" />
                <span className="font-medium text-white">14 Emotion Types</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-tiffany-blue" />
                <span className="font-medium text-white">Spiritual Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Background Decorations */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-br from-tiffany-blue/20 to-tiffany-light/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-gradient-to-br from-tiffany-light/15 to-tiffany-blue/5 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-br from-tiffany-soft/20 to-transparent rounded-full blur-3xl" />
        </div>
      </section>

      {/* Features Section - Inspired by Headspace */}
      <section className="py-24 px-4 bg-gray-900">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
              How Mend Works
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              A simple, beautiful way to support your emotional wellbeing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🕊️"
              title="Emotional Intelligence"
              description="Mend listens like the heart—recognizing 14 distinct emotional states and responding with Scripture, poetry, and wisdom tailored to what you’re truly feeling."
              gradient="from-blue-100 to-blue-50"
              delay={0}
            />
            <FeatureCard
              icon="🎨"
              title="Art Therapy"
              description="Connect with real-world art therapy resources and creative expression tools to complement your digital healing journey."
              gradient="from-purple-100 to-purple-50"
              delay={0.1}
            />
            <FeatureCard
              icon="🤝"
              title="Community Connection"
              description="Join a supportive community of individuals on similar healing journeys, sharing experiences and encouragement."
              gradient="from-pink-100 to-pink-50"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Emotion Types Preview */}
      <section className="py-24 px-4 bg-black">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
              Understanding Your Emotions
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Mend recognizes 14 distinct emotional states, from the gentle ache of disappointment to the weight of grief and despair,
              providing targeted support for each stage of your healing journey.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-6xl mx-auto">
            {[
              { emoji: '😞', label: 'Disappointment', color: 'from-stone-100 to-stone-50' },
              { emoji: '😔', label: 'Regret', color: 'from-purple-100 to-purple-50' },
              { emoji: '😰', label: 'Anxiety', color: 'from-blue-100 to-blue-50' },
              { emoji: '😨', label: 'Fear', color: 'from-indigo-100 to-indigo-50' },
              { emoji: '🌙', label: 'Loneliness', color: 'from-amber-100 to-amber-50' },
              { emoji: '💔', label: 'Sadness', color: 'from-slate-100 to-slate-50' },
              { emoji: '😤', label: 'Envy', color: 'from-violet-100 to-violet-50' },
              { emoji: '😠', label: 'Resentment', color: 'from-fuchsia-100 to-fuchsia-50' },
              { emoji: '🌿', label: 'Guilt', color: 'from-lime-100 to-lime-50' },
              { emoji: '😳', label: 'Shame', color: 'from-rose-100 to-rose-50' },
              { emoji: '🔥', label: 'Anger', color: 'from-red-100 to-red-50' },
              { emoji: '💔', label: 'Betrayal', color: 'from-orange-100 to-orange-50' },
              { emoji: '💧', label: 'Grief', color: 'from-sky-100 to-sky-50' },
              { emoji: '🌫️', label: 'Despair', color: 'from-gray-200 to-gray-100' },
            ].map((emotion, index) => (
              <div
                key={emotion.label}
                className="modern-card p-4 text-center group cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={`w-16 h-16 mx-auto mb-3 rounded-xl bg-gradient-to-br ${emotion.color} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
                  {emotion.emoji}
                </div>
                <p className="text-sm font-semibold text-white">{emotion.label}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <LinkButton href="/how-it-works" variant="outline" size="md" className="inline-block">
              Explore All Emotions
              <ArrowRight className="w-4 h-4" />
            </LinkButton>
            <LinkButton
              href="/dashboard/mood"
              variant="primary"
              size="md"
              className="inline-block mt-4"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Track Your Mood
            </LinkButton>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gray-900">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Begin Your Healing Journey?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Start with a free reflection session and discover how Mend can support your emotional wellbeing.
          </p>
          <LinkButton
            href="/reflect"
            variant="primary"
            size="lg"
            icon={<ArrowRight className="w-5 h-5" />}
            className="inline-block"
          >
            Start Your First Reflection
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
