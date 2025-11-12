import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getEmotionConfig } from '@/lib/emotions/config';

export default async function HowItWorksPage() {
  let user = null;
  
  // Only check for user if Supabase is configured
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const {
        data: { user: supabaseUser },
      } = await supabase.auth.getUser();
      user = supabaseUser;
    } catch (error) {
      // If Supabase fails, continue without user (test mode)
      console.warn('Supabase not available, running in test mode');
    }
  }

  const emotions = [
    'disappointment',
    'regret',
    'anxiety',
    'fear',
    'loneliness',
    'sadness',
    'envy',
    'resentment',
    'guilt',
    'shame',
    'anger',
    'betrayal',
    'grief',
    'despair',
  ];

  return (
    <div className="bg-gradient-to-b from-[#F8F6F3] to-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-block">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center shadow-lg">
              <span className="text-4xl">🕊️</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 tracking-tight">
            How <span className="bg-gradient-to-r from-tiffany-blue via-tiffany-light to-tiffany-blue bg-clip-text text-transparent">Mend</span> Works
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
            An emotional healing ecosystem that unites AI-guided digital reflection
            with real-world art therapy and community connection.
          </p>
        </div>
        <div
          className="absolute inset-0 -z-10"
          aria-hidden="true"
        >
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-br from-tiffany-blue/20 to-tiffany-light/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-gradient-to-br from-tiffany-light/15 to-tiffany-blue/5 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
        </div>
      </section>

      {/* The Concept */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="modern-card p-10 md:p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
              The Mend Concept
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Mend is built on a simple yet powerful idea: <strong>healing happens when digital tools meet human connection.</strong> We've created an ecosystem that starts with AI-powered emotional intelligence and extends into real-world therapeutic experiences.
              </p>
              <p>
                Our platform recognizes that emotional healing is not a one-size-fits-all journey. Some days you need quiet reflection in your own space. Other days, you need the support of community, the expression of art, or the wisdom of shared experience. Mend provides both.
              </p>
              <p>
                By combining cutting-edge AI technology with the timeless practices of art therapy, community support, and spiritual guidance, Mend offers a comprehensive path to self-reconciliation—helping you make peace with your past, understand your present, and move forward with hope.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-[#F8F6F3]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Core Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for your emotional healing journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Emotion Intelligence */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🧠</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Emotion Intelligence
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our AI-powered system understands 14 distinct negative emotions—from light feelings like disappointment to very heavy emotions like grief and despair. It personalizes your experience based on your unique emotional landscape, providing targeted support when you need it most.
              </p>
            </div>

            {/* AI Reflections */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                AI Reflections
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Powered by Claude AI, receive personalized 3-paragraph reflections that help you understand and process your emotions. Each reflection is tailored to your specific emotional state, providing empathy, insight, and gentle guidance.
              </p>
            </div>

            {/* Mood Tracking */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Mood Tracking
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Track your emotional journey with visual emotion pickers, intensity sliders (1-10), and optional notes. Watch your patterns emerge over time and gain insights into your emotional rhythms and triggers.
              </p>
            </div>

            {/* Reflection Library */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📚</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Reflection Library
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Browse, search, and filter all your reflections. View them in grid or list mode, download beautiful reflection cards as images, and revisit your healing journey whenever you need encouragement.
              </p>
            </div>

            {/* Christian Mode */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-100 to-yellow-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🙏</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Christian Mode
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Optional Scripture and prayer guidance integrated into your reflections. Access curated biblical content, prayers, and spiritual wisdom that aligns with your emotional needs and faith journey.
              </p>
            </div>

            {/* Dashboard */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📈</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Dashboard
              </h3>
              <p className="text-gray-600 leading-relaxed">
                View your healing statistics, mood trends, and recent reflections all in one place. Track your progress, celebrate milestones, and gain a holistic view of your emotional wellbeing journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Journey */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your Healing Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From digital reflection to real-world connection
            </p>
          </div>

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="modern-card p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">1</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Start with Digital Reflection
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg mb-4">
                    Begin your journey in the comfort of your own space. Use Mend's mood tracking to check in with yourself, then receive AI-powered reflections that help you understand and process your emotions.
                  </p>
                  <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                    <li>Track your daily emotions with visual pickers</li>
                    <li>Receive personalized AI reflections</li>
                    <li>Build your reflection library over time</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="modern-card p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">2</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Explore Your Emotional Landscape
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg mb-4">
                    Mend's emotion intelligence system recognizes 14 distinct negative emotions and provides targeted support for each. Whether you're experiencing disappointment, anxiety, grief, or despair, you'll receive content and reflections specifically designed for your emotional state.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                    {emotions.slice(0, 12).map((emotion) => {
                      const config = getEmotionConfig(emotion as any);
                      if (!config) return null;
                      return (
                        <div key={emotion} className="flex items-center gap-2 p-2 rounded-lg bg-gray-50">
                          <span className="text-xl">{config.emoji}</span>
                          <span className="text-sm font-medium text-gray-700">{config.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="modern-card p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">3</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Connect with Bayview Hub
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg mb-4">
                    When you're ready to deepen your healing, Mend connects you with Bayview Hub in Mornington Peninsula. Here, digital reflection meets real-world therapeutic experiences:
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="p-4 bg-gradient-to-br from-tiffany-soft to-white rounded-lg border border-tiffany-blue/20">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">🎨</span>
                        <h4 className="font-bold text-gray-900">Art Therapy</h4>
                      </div>
                      <p className="text-sm text-gray-600">Workshops and creative expression sessions</p>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-tiffany-soft to-white rounded-lg border border-tiffany-blue/20">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">🌿</span>
                        <h4 className="font-bold text-gray-900">Healing Gardens</h4>
                      </div>
                      <p className="text-sm text-gray-600">Peaceful spaces for reflection and connection</p>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-tiffany-soft to-white rounded-lg border border-tiffany-blue/20">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">👥</span>
                        <h4 className="font-bold text-gray-900">Support Groups</h4>
                      </div>
                      <p className="text-sm text-gray-600">Community gatherings for shared healing</p>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-tiffany-soft to-white rounded-lg border border-tiffany-blue/20">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">🖼️</span>
                        <h4 className="font-bold text-gray-900">Gallery Exhibitions</h4>
                      </div>
                      <p className="text-sm text-gray-600">Art shows featuring community healing journeys</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="modern-card p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-400 to-green-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">4</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Build Lasting Resilience
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    As you continue your journey, Mend helps you build emotional resilience. Track your progress, identify patterns, and celebrate growth. Your reflection library becomes a testament to your healing journey, and your dashboard shows how far you've come.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Technology */}
      <section className="py-16 px-4 bg-gradient-to-b from-[#F8F6F3] to-white">
        <div className="container mx-auto max-w-5xl">
          <div className="modern-card p-10 md:p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
              Powered by Advanced Technology
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  AI-Powered Intelligence
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Mend uses Anthropic's Claude AI to generate empathetic, personalized reflections. Our emotion-specific prompts ensure that every reflection is tailored to your unique emotional state and healing needs.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Natural language emotion detection</li>
                  <li>Context-aware reflection generation</li>
                  <li>Personalized content curation</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="text-3xl">🗄️</span>
                  Secure & Private
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Your emotional data is protected with enterprise-grade security. Built on Supabase, Mend ensures your reflections, mood entries, and personal information remain private and secure.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>End-to-end encryption</li>
                  <li>GDPR compliant</li>
                  <li>Your data, your control</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-b from-white via-tiffany-soft/20 to-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="modern-card p-12 md:p-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Ready to Begin?
            </h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Start your healing journey today. Experience the power of AI-guided reflection
              and discover the path to emotional wholeness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!user ? (
                <>
                  <Link
                    href="/signup"
                    className="px-10 py-5 bg-gradient-to-r from-tiffany-blue to-tiffany-light text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-tiffany-blue/25 transition-all duration-300 text-lg transform hover:scale-105"
                  >
                    Start Your Journey
                  </Link>
                  <Link
                    href="/test/reflect"
                    className="px-10 py-5 border-2 border-gray-200 rounded-2xl font-semibold hover:border-tiffany-blue/50 hover:bg-white/80 transition-all duration-300 text-lg text-gray-700 hover:text-tiffany-blue"
                  >
                    Try It Free
                  </Link>
                </>
              ) : (
                <Link
                  href="/dashboard"
                  className="px-10 py-5 bg-gradient-to-r from-tiffany-blue to-tiffany-light text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-tiffany-blue/25 transition-all duration-300 text-lg transform hover:scale-105"
                >
                  Go to Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

