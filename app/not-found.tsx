import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-4 text-white">404</div>
        <h1 className="text-3xl font-bold text-white mb-2">Page Not Found</h1>
        <p className="text-gray-300 mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-gradient-to-r from-tiffany-blue to-tiffany-light text-white rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

