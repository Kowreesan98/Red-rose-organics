'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-900 px-4 text-center">
      <div className="mb-6 text-6xl">🌱</div>
      <h1 className="mb-3 font-playfair text-3xl font-bold text-white">
        Something went wrong
      </h1>
      <p className="mb-8 max-w-md text-white/60 leading-relaxed">
        We encountered an unexpected error. Please try again or return to the home page.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500 transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
