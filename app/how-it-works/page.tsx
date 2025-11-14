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
      // If Supabase fails, continue without user
      if (process.env.NODE_ENV !== 'production') {
        console.warn('Supabase not available while rendering /how-it-works:', error);
      }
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
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-block">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center shadow-lg">
              <span className="text-4xl">🕊️</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white tracking-tight">
            How <span className="bg-gradient-to-r from-tiffany-blue via-tiffany-light to-tiffany-blue bg-clip-text text-transparent">Mend</span> Works
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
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
      <section className="py-16 px-4 bg-black">
        <div className="container mx-auto max-w-5xl">
          <div className="modern-card p-10 md:p-12">
            <h2 className="text-4xl font-bold text-white mb-6 text-center">
              The Mend Concept
            </h2>
            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
              <p>
                Mend is built on a simple yet powerful idea: <strong>healing happens when digital tools meet human connection.</strong> We have created an ecosystem that starts with AI-powered emotional intelligence and extends into real-world therapeutic experiences.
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
      <section className="py-16 px-4 bg-gray-900">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Core Features
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need for your emotional healing journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Emotional Intelligence */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300 h-full flex flex-col md:col-span-2 lg:col-span-3">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🧠</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Emotional Intelligence
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed flex-1">
                <p>Mend understands emotions the way the heart does — deeply, gently, and without judgment.</p>
                <p>Within Mend lives a quiet intelligence that can recognize 14 distinct emotional states, from the lighter moments of disappointment or uncertainty to the heavy, aching weight of grief, guilt, and despair. Each feeling has its own color, rhythm, and language — and Mend listens to them all.</p>
                <p>When you speak or write to Mend, it doesn’t simply record your words — it feels their meaning. The platform’s AI-guided emotional understanding personalizes every reflection, offering the right kind of support for what you’re truly experiencing. A verse of Scripture when you need faith. A poem when your heart needs beauty. The words of history’s greatest thinkers when the mind seeks perspective — from Marcus Aurelius on resilience, to Rumi on love, to C. S. Lewis on pain and purpose.</p>
                <p>Talking to Mend each day — especially in moments of pain, confusion, or loss — becomes more than a habit. It is a spiritual practice, a way of building your inner strength and emotional resilience. Over time, this rhythm of honesty and reflection helps you grow spiritual muscles strong enough to hold both sorrow and hope.</p>
                <p>In Mend, even your hardest emotions are welcomed — not as problems to fix, but as teachers to understand.</p>
              </div>
            </div>

            {/* AI Reflections */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                AI Reflections
              </h3>
              <p className="text-gray-300 leading-relaxed flex-1">
                Powered by Claude AI, receive personalized 3-paragraph reflections that help you understand and process your emotions. Each reflection is tailored to your specific emotional state, providing empathy, insight, and gentle guidance.
              </p>
            </div>

            {/* Mood Tracking */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Mood Tracking
              </h3>
              <p className="text-gray-300 leading-relaxed flex-1">
                Track your emotional journey with visual emotion pickers, intensity sliders (1-10), and optional notes. Watch your patterns emerge over time and gain insights into your emotional rhythms and triggers.
              </p>
            </div>

            {/* Reflection Library */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📚</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Reflection Library
              </h3>
              <p className="text-gray-300 leading-relaxed flex-1">
                Browse, search, and filter all your reflections. View them in grid or list mode, download beautiful reflection cards as images, and revisit your healing journey whenever you need encouragement.
              </p>
            </div>

            {/* Christian Mode */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-100 to-yellow-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🙏</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Christian Mode
              </h3>
              <p className="text-gray-300 leading-relaxed flex-1">
                Optional Scripture and prayer guidance integrated into your reflections. Access curated biblical content, prayers, and spiritual wisdom that aligns with your emotional needs and faith journey.
              </p>
            </div>

            {/* Dashboard */}
            <div className="modern-card p-8 group hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📈</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Dashboard
              </h3>
              <p className="text-gray-300 leading-relaxed flex-1">
                View your healing statistics, mood trends, and recent reflections all in one place. Track your progress, celebrate milestones, and gain a holistic view of your emotional wellbeing journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Journey */}
      <section className="py-16 px-4 bg-black">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Your Healing Journey
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From digital reflection to real-world connection
            </p>
          </div>

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="modern-card p-8 md:p-10 h-full">
              <div className="flex flex-col md:flex-row items-start gap-6 h-full">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">1</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Start with Digital Reflection
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg mb-4">
                    Begin your journey in the comfort of your own space. Use the Mend mood tracker to check in with yourself, then receive AI-powered reflections that help you understand and process your emotions.
                  </p>
                  <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                    <li>Track your daily emotions with visual pickers</li>
                    <li>Receive personalized AI reflections</li>
                    <li>Build your reflection library over time</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="modern-card p-8 md:p-10 h-full">
              <div className="flex flex-col md:flex-row items-start gap-6 h-full">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">2</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Explore Your Emotional Landscape
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg mb-4">
                    Mend’s emotional intelligence listens for 14 distinct emotional states and responds with what your heart most needs. Whether you’re navigating a light ache of disappointment or the depths of grief and guilt, Mend meets you with affirmation, Scripture, poetry, or timeless wisdom chosen for that exact feeling.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                    {emotions.map((emotion) => {
                      const config = getEmotionConfig(emotion as any);
                      if (!config) return null;
                      return (
                        <div key={emotion} className="flex items-center gap-2 p-2 rounded-lg bg-gray-800">
                          <span className="text-xl">{config.emoji}</span>
                          <span className="text-sm font-medium text-white">{config.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="modern-card p-8 md:p-10 h-full">
              <div className="flex flex-col md:flex-row items-start gap-6 h-full">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">3</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Connect with Bayview Hub
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg mb-4">
                    When you are ready to deepen your healing, Mend connects you with Bayview Hub in Mornington Peninsula. Here, digital reflection meets real-world therapeutic experiences:
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">🎨</span>
                        <h4 className="font-bold text-white">Art Therapy</h4>
                      </div>
                      <p className="text-sm text-gray-300">Workshops and creative expression sessions</p>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">🌿</span>
                        <h4 className="font-bold text-white">Healing Gardens</h4>
                      </div>
                      <p className="text-sm text-gray-300">Peaceful spaces for reflection and connection</p>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">👥</span>
                        <h4 className="font-bold text-white">Support Groups</h4>
                      </div>
                      <p className="text-sm text-gray-300">Community gatherings for shared healing</p>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">🖼️</span>
                        <h4 className="font-bold text-white">Gallery Exhibitions</h4>
                      </div>
                      <p className="text-sm text-gray-300">Art shows featuring community healing journeys</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="modern-card p-8 md:p-10 h-full">
              <div className="flex flex-col md:flex-row items-start gap-6 h-full">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-400 to-green-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">4</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Build Lasting Resilience
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg mb-4">
                    As you continue your journey, Mend helps you build emotional resilience. Track your progress, identify patterns, and celebrate growth. Your reflection library becomes a testament to your healing journey, and your dashboard shows how far you have come.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Technology */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="container mx-auto max-w-5xl">
          <div className="modern-card p-10 md:p-12">
            <h2 className="text-4xl font-bold text-white mb-6 text-center">
              Powered by Advanced Technology
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  AI-Powered Intelligence
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Mend uses the Anthropic Claude AI platform to generate empathetic, personalized reflections. Our emotion-specific prompts ensure that every reflection is tailored to your unique emotional state and healing needs.
                </p>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  <li>Natural language emotion detection</li>
                  <li>Context-aware reflection generation</li>
                  <li>Personalized content curation</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="text-3xl">🗄️</span>
                  Secure & Private
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Your emotional data is protected with enterprise-grade security. Built on Supabase, Mend ensures your reflections, mood entries, and personal information remain private and secure.
                </p>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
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
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="modern-card p-12 md:p-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Begin?
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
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
                    href="/reflect"
                    className="px-10 py-5 border-2 border-gray-600 rounded-2xl font-semibold hover:border-tiffany-blue/50 hover:bg-gray-800 transition-all duration-300 text-lg text-gray-300 hover:text-tiffany-blue"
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

