import MoodTracker from '@/components/mood/MoodTracker';

export default function TestMoodPage() {
  return (
    <div className="bg-gradient-to-b from-[#F8F6F3] to-white min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-4">
            🧪 Test Mode - No Sign Up Required
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-3">Test Mood Tracking</h1>
          <p className="text-xl text-gray-600">
            Try the mood tracking feature. Mood entries will be tracked but not saved to your account.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <MoodTracker testMode={true} />
          <div className="modern-card p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Test Mode Notice</h2>
            <p className="text-gray-600 leading-relaxed">
              In test mode, your mood entries are tracked locally in your browser but not saved to the database. 
              To save your mood history, please sign up for an account.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

