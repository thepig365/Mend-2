import Link from 'next/link';

export default function QuickActions() {
  return (
    <div className="grid md:grid-cols-2 gap-6 mt-8">
      <Link
        href="/dashboard/reflect"
        className="modern-card p-8 group block"
      >
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-tiffany-blue to-tiffany-light flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
            <span className="text-3xl">✍️</span>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-tiffany-blue transition-colors">
              New Reflection
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Start a new reflection session and receive AI-guided insights
            </p>
          </div>
          <div className="text-tiffany-blue opacity-0 group-hover:opacity-100 transition-opacity">
            →
          </div>
        </div>
      </Link>

      <Link
        href="/dashboard/mood"
        className="modern-card p-8 group block"
      >
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-300 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
            <span className="text-3xl">📊</span>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
              Track Mood
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Log how you're feeling today and track patterns over time
            </p>
          </div>
          <div className="text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
            →
          </div>
        </div>
      </Link>
    </div>
  );
}

