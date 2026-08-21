"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[60vh] flex-1 flex-col items-center justify-center gap-6 bg-white px-5 text-center">
      <p className="text-display-hero font-bold text-red">Something went wrong</p>
      <h1 className="text-headline-quote font-bold text-navy">
        We couldn&apos;t load this page right now.
      </h1>
      <p className="max-w-md text-body-lg text-ink-muted">
        Please try again in a moment. If the problem continues, contact the school office.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-12 items-center justify-center rounded-lg bg-red px-7 text-nav-link font-semibold text-white transition-colors hover:bg-red-dark"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-lg border border-navy bg-white px-7 text-nav-link font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}