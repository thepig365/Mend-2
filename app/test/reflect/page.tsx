import ReflectionForm from '@/components/reflection/ReflectionForm';

export default function TestReflectPage() {
  return (
    <div className="bg-gradient-to-b from-[#F8F6F3] to-white min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-4">
            🧪 Test Mode - No Sign Up Required
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-3">Test Reflection</h1>
          <p className="text-xl text-gray-600">
            Try the emotion input and AI reflection features. Reflections will be generated but not saved.
          </p>
        </div>

        <ReflectionForm testMode={true} />
      </div>
    </div>
  );
}

