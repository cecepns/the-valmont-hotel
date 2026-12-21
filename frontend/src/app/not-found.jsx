import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-valmont-cream px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-valmont-burgundy mb-3">
        THE VALMONT HOTEL
      </p>
      <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-valmont-charcoal">
        404
      </h1>
      <p className="mt-4 text-sm sm:text-base text-valmont-slate max-w-md">
        The page you are looking for could not be found. Return to our homepage
        to explore rooms, dining, and exclusive offers.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center px-6 py-3 bg-valmont-burgundy text-white text-xs font-semibold uppercase tracking-widest rounded-sm hover:bg-valmont-burgundy-dark transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
