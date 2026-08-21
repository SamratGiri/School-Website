import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-1 flex-col items-center justify-center gap-6 bg-white px-5 text-center">
      <p className="text-display-hero font-extrabold text-navy">404</p>
      <h1 className="text-headline-quote font-bold text-ink">Page Not Found</h1>
      <p className="max-w-md text-body-lg text-ink-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="rounded-full bg-red px-8 py-3.5 text-nav-link font-semibold text-white transition-colors hover:bg-red-bright"
      >
        Back to Home
      </Link>
    </main>
  );
}