import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getEmotionConfig } from '@/lib/emotions/config';

export default async function AboutPage() {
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
        console.warn('Supabase not available while rendering /about:', error);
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white tracking-tight">
            About <span className="bg-gradient-to-r from-tiffany-blue via-tiffany-light to-tiffany-blue bg-clip-text text-transparent">Mend</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
            An emotional healing ecosystem that unites AI-guided digital reflection
            with real-world art therapy and community connection.
          </p>
        </div>
      </section>

      {/* Who is Mend */}
      <section className="py-16 px-4 bg-black">
        <div className="container mx-auto max-w-4xl">
          <div className="modern-card p-10 md:p-12">
            <h2 className="text-4xl font-bold text-white mb-6">Who is Mend?</h2>
            <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
              <p>Mend is a sanctuary for emotional healing — a place where reflection, creativity, and community come together.</p>
              <p>It began as a simple idea: that healing isn’t a destination, but a living journey — one that grows with you through reflection, story, art, and connection. Mend helps you listen to your inner world, speak your truth, and turn emotion into expression.</p>
              <p>Through our AI-guided emotional intelligence, Mend gently helps you understand your feelings and find words for what lives within. Whether you write or speak your reflections, Mend listens — with empathy, not judgment — and offers thoughtful responses through poetry, music, Scripture, and creative guidance that soothe the emotions you’re experiencing.</p>
              <p>But Mend is more than a digital companion.</p>
              <p>It’s a bridge to real life — a pathway that connects you to the vibrant world of Bayview Hub in the Mornington Peninsula, where reflection becomes community.</p>
              <p>At Bayview Hub, healing continues through Art Therapy workshops, where stories and emotions find form in paint, clay, and color. In the Art Gallery, the quiet beauty of shared creation reminds us that we’re never alone in our struggles.</p>
              <p>Step outside and you’ll find the Scenery Edible Gardens — a living reflection space where families plant, harvest, and reconnect with nature. The scent of soil and herbs blends with music, laughter, and conversation over food and wine, turning healing into celebration.</p>
              <p>Through Mend, your private reflections grow roots in the real world — expressed through art, nature, music, and community.</p>
              <p>Here, self-reconciliation becomes more than introspection; it becomes participation — a shared rhythm of renewal among people, creativity, and the landscape of Bayview.</p>
              <p>Mend is not just an app.</p>
              <p>It is a living movement of healing — where technology listens, art speaks, and community embraces.</p>
              <p>A place to feel, to create, to belong.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center text-white mb-4">
            What Problems Does Mend Solve?
          </h2>
          <p className="text-xl text-gray-300 text-center mb-12 max-w-3xl mx-auto">
            We address the complex challenges of emotional healing and self-reconciliation
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="modern-card p-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-tiffany-blue/20 to-tiffany-light/20 flex items-center justify-center mb-6">
                <span className="text-3xl">💔</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Unprocessed Emotions
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Many people carry unresolved emotions—grief, guilt, shame, anger—that weigh
                heavily on their hearts. Without proper processing, these emotions can lead
                to anxiety, depression, and relationship difficulties. Mend provides a
                safe space to explore and understand these feelings.
              </p>
            </div>

            <div className="modern-card p-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center mb-6">
                <span className="text-3xl">🔗</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Disconnection from Self
              </h3>
              <p className="text-gray-300 leading-relaxed">
                In our fast-paced world, we often lose touch with our inner selves. We
                suppress emotions, ignore our needs, and forget how to truly listen to our
                hearts. Mend helps you reconnect with your authentic self through guided
                reflection and self-awareness practices.
              </p>
            </div>

            <div className="modern-card p-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center mb-6">
                <span className="text-3xl">🌊</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Lack of Support
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Healing is difficult to do alone. Many people struggle because they lack
                access to professional therapy, supportive communities, or understanding
                friends and family. Mend bridges this gap by connecting you with both
                AI-guided support and real-world community at Bayview Hub.
              </p>
            </div>

            <div className="modern-card p-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                No Clear Path Forward
              </h3>
              <p className="text-gray-300 leading-relaxed">
                When you are struggling emotionally, it is hard to know where to start or
                how to move forward. Mend provides a structured yet flexible approach to
                healing, with personalized reflections, mood tracking, and clear pathways
                to both digital and in-person support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Understanding Difficult Emotions */}
      <section className="py-16 px-4 bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Understanding Difficult Emotions
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              All emotions are valid and serve a purpose. Here is how Mend helps you work
              through challenging feelings:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {emotions.map((emotion) => {
              const config = getEmotionConfig(emotion as any);
              return (
                <div key={emotion} className="modern-card p-6 group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${config.color}20` }}>
                      <span className="text-2xl">{config.emoji}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{config.label}</h3>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {emotion === 'disappointment' && 'Disappointment comes when expectations are not met. Mend helps you process these feelings and find acceptance and growth.'}
                    {emotion === 'regret' && 'Regret reflects on past choices. Mend guides you to learn from the past and move forward with self-forgiveness.'}
                    {emotion === 'anxiety' && 'Anxiety reflects how your body responds to perceived threats. Mend helps you identify triggers and develop healthy coping strategies.'}
                    {emotion === 'fear' && 'Fear protects us but can also paralyze. Mend helps you understand your fears and find courage to face them.'}
                    {emotion === 'loneliness' && 'Loneliness reflects a need for connection. Mend connects you with community and helps you build meaningful relationships.'}
                    {emotion === 'sadness' && 'Sadness allows us to process loss and disappointment. Mend provides a safe space to feel and understand your sadness.'}
                    {emotion === 'envy' && 'Envy reveals unmet needs and desires. Mend helps you shift from comparison to contentment and gratitude.'}
                    {emotion === 'resentment' && 'Resentment holds onto past hurts. Mend guides you toward forgiveness and release from bitterness.'}
                    {emotion === 'guilt' && 'Guilt signals when we have acted against our values. Mend guides you toward self-forgiveness and making amends where possible.'}
                    {emotion === 'shame' && 'Shame makes us feel fundamentally flawed. Mend helps you separate your actions from your worth and rebuild self-compassion.'}
                    {emotion === 'anger' && 'Anger protects us from harm but can be destructive. Mend helps you understand its message and express it healthily.'}
                    {emotion === 'betrayal' && 'Betrayal breaks trust and causes deep pain. Mend helps you process the hurt and rebuild trust in yourself and others.'}
                    {emotion === 'grief' && 'Grief is the natural response to loss. Through reflection and support, Mend helps you honor your feelings and find meaning in your journey.'}
                    {emotion === 'despair' && 'Despair feels like complete hopelessness. Mend provides support and helps you find glimmers of light even in darkness.'}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Mend Your Heart */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              How to Mend Your Heart: The Path to Self-Reconciliation
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Self-reconciliation is the process of making peace with yourself—accepting
              your past, understanding your present, and moving forward with compassion.
            </p>
          </div>

          <div className="space-y-8">
            <div className="modern-card p-8 md:p-10">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">1</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Acknowledge Your Feelings
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    The first step to healing is acknowledging what you are feeling without
                    judgment. Use the Mend mood tracker to regularly check in with yourself
                    and identify patterns in your emotional landscape.
                  </p>
                </div>
              </div>
            </div>

            <div className="modern-card p-8 md:p-10">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">2</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Reflect with Compassion
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    Through AI-guided reflections, explore your emotions with curiosity
                    rather than criticism. Mend offers personalized reflections to help you
                    understand the roots of your feelings and see yourself with the same
                    compassion you would offer a friend.
                  </p>
                </div>
              </div>
            </div>

            <div className="modern-card p-8 md:p-10">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">3</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Process and Release
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    Writing about your experiences helps process difficult emotions. The Mend
                    reflection library becomes a safe space to express yourself fully,
                    download your insights, and track your healing journey over time.
                  </p>
                </div>
              </div>
            </div>

            <div className="modern-card p-8 md:p-10">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-green-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">4</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Connect with Community
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    Healing happens in connection. Mend connects you with Bayview Hub,
                    where art therapy workshops, support groups, and healing gardens offer
                    opportunities to process emotions through creative expression and
                    community support.
                  </p>
                </div>
              </div>
            </div>

            <div className="modern-card p-8 md:p-10">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">5</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Practice Self-Forgiveness
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    Self-reconciliation requires forgiving yourself for past mistakes and
                    accepting your humanity. The Mend content library provides Scripture,
                    quotes, and wisdom to support you in this journey toward self-acceptance.
                  </p>
                </div>
              </div>
            </div>

            <div className="modern-card p-8 md:p-10">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-400 to-pink-300 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-white">6</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Build Resilience
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    Healing is not linear. Mend helps you build emotional resilience by
                    tracking your progress, celebrating small wins, and providing tools to
                    navigate future challenges with greater wisdom and self-compassion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Mend Approach */}
      <section className="py-16 px-4 bg-black">
        <div className="container mx-auto max-w-5xl">
          <div className="modern-card p-10 md:p-12">
            <h2 className="text-4xl font-bold text-white mb-6 text-center">
              The Mend Approach
            </h2>
            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
              <p>
                <strong>Digital + Physical:</strong> Mend uniquely combines AI-powered
                digital reflection with real-world therapeutic experiences. Start your
                healing journey online with personalized AI reflections, then deepen your
                practice through art therapy and community connection at Bayview Hub.
              </p>
              <p>
                <strong>Emotion-Content Matrix:</strong> Our sophisticated system matches
                your emotional state with curated content—Scripture, music, art, quotes,
                and therapeutic resources—designed to support your specific healing needs.
              </p>
              <p>
                <strong>Personalized Journey:</strong> Every reflection is tailored to your
                unique emotional landscape. Our AI understands context, intensity, and
                patterns, providing insights that grow with you over time.
              </p>
              <p>
                <strong>Community Connection:</strong> Healing happens in relationship.
                Mend connects you with the Bayview Hub healing gardens, support groups, art
                therapy workshops, and gallery exhibitions—creating a bridge between digital
                wellness and human connection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="modern-card p-12 md:p-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Begin Your Healing Journey
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
              Take the first step toward self-reconciliation. Join Mend today and discover
              a compassionate path to emotional healing.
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
                    href="/login"
                    className="px-10 py-5 border-2 border-gray-600 rounded-2xl font-semibold hover:border-tiffany-blue/50 hover:bg-gray-800 transition-all duration-300 text-lg text-gray-300 hover:text-tiffany-blue"
                  >
                    Sign In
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

