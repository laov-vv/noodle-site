import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-sand mb-4">404</h1>
        <p className="text-xl text-earth/70 mb-8">
          Page not found
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-sand text-white font-semibold rounded-xl hover:bg-sand/90 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
